import Conversation from "../models/Conversation.js";
import Document from "../models/Document.js";
import Message from "../models/Message.js";
import { streamAnswer } from "../services/aiService.js";
import {
  buildPrompt,
  findSources,
  GENERAL_INSTRUCTIONS,
  getCitedSources,
  RAG_INSTRUCTIONS,
  removeCitations,
} from "../services/ragService.js";
import ApiError from "../utils/ApiError.js";
import { sendSuccess } from "../utils/ApiResponse.js";

const HISTORY_LIMIT = 10;

const findOwnedConversation = async (id, userId) => {
  const conversation = await Conversation.findOne({ _id: id, user: userId });
  if (!conversation) throw new ApiError(404, "Conversation not found");
  return conversation;
};

const getConversation = async (
  { conversationId, documentId, message },
  userId,
) => {
  if (conversationId) return findOwnedConversation(conversationId, userId);

  if (
    documentId &&
    !(await Document.exists({ _id: documentId, user: userId }))
  ) {
    throw new ApiError(404, "Document not found");
  }
  return new Conversation({
    user: userId,
    title: message.slice(0, 60),
    document: documentId,
  });
};

const saveMessages = async (conversation, question, reply) => {
  conversation.updatedAt = new Date(); // moves it to the top of the list
  await conversation.save();

  const owner = { user: conversation.user, conversation: conversation._id };
  const [, savedReply] = await Message.insertMany([
    { ...owner, role: "user", content: question },
    { ...owner, role: "assistant", ...reply },
  ]);
  return savedReply;
};

export const sendMessage = async (req, res) => {
  const question = req.body.message;
  const conversation = await getConversation(req.body, req.user._id);

  const history = await Message.find({ conversation: conversation._id })
    .sort("-_id")
    .limit(HISTORY_LIMIT);
  history.reverse();

  const previous = history.findLast((msg) => msg.role === "user");
  const sources = await findSources({
    userId: req.user._id,
    documentId: conversation.document,
    question: previous ? `${previous.content}\n${question}` : question,
  });

  const abort = new AbortController();
  res.on("close", () => abort.abort());

  const sendLine = (data) => {
    if (!res.headersSent) res.type("application/x-ndjson");
    res.write(JSON.stringify(data) + "\n");
  };

  const askGemini = (instructions, content) =>
    streamAnswer({
      instructions,
      messages: [
        ...history.map((msg) => ({
          role: msg.role,
          content: removeCitations(msg.content),
        })),
        { role: "user", content },
      ],
      abortSignal: abort.signal,
    });

  try {
    let answer = "";
    let sentLength = 0;
    const sendNewText = () => {
      if (answer.length === sentLength) return;
      sendLine({ type: "text", text: answer.slice(sentLength) });
      sentLength = answer.length;
    };

    // 1. Answer from the documents. A real document answer cites its sources, so
    // nothing is sent before the first citation.
    let cited = [];
    if (sources.length > 0) {
      const prompt = buildPrompt(question, sources);
      for await (const text of askGemini(RAG_INSTRUCTIONS, prompt)) {
        answer += text;
        cited = getCitedSources(answer, sources);
        if (cited.length > 0) sendNewText();
      }
    }

    // 2. No citation means the documents do not have the answer: use general
    // knowledge instead
    const isGeneral = cited.length === 0;
    if (abort.signal.aborted) return;
    if (isGeneral) {
      answer = "";
      for await (const text of askGemini(GENERAL_INSTRUCTIONS, question)) {
        if (!answer) sendLine({ type: "general" });
        answer += text;
        sendNewText();
      }
    }
    if (abort.signal.aborted) return;
    if (!answer)
      throw new ApiError(502, "The AI returned no answer. Please try again");

    const message = await saveMessages(conversation, question, {
      content: isGeneral ? removeCitations(answer) : answer,
      sources: cited,
      isGeneral,
    });
    sendLine({ type: "done", conversation, message });
    res.end();
  } catch (err) {
    if (!res.headersSent) throw err;

    if (!(err instanceof ApiError)) console.error(err);
    sendLine({
      type: "error",
      message: "The answer was interrupted. Please try again",
    });
    res.end();
  }
};

export const getConversations = async (req, res) => {
  const conversations = await Conversation.find({ user: req.user._id }).sort(
    "-updatedAt",
  );
  sendSuccess(res, 200, "Conversations fetched successfully", {
    conversations,
  });
};

export const getConversationById = async (req, res) => {
  const conversation = await findOwnedConversation(req.params.id, req.user._id);
  const messages = await Message.find({ conversation: conversation._id }).sort(
    "_id",
  );
  sendSuccess(res, 200, "Conversation fetched successfully", {
    conversation,
    messages,
  });
};

export const deleteConversation = async (req, res) => {
  const conversation = await findOwnedConversation(req.params.id, req.user._id);
  await Message.deleteMany({ conversation: conversation._id });
  await conversation.deleteOne();
  sendSuccess(res, 200, "Conversation deleted successfully");
};
