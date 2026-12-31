"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import { api, ApiError } from "@/lib/api";

export function useChat() {
  const [messages, setMessages] = useState([]);
  const [conversationId, setConversationId] = useState(null);
  const [generating, setGenerating] = useState(false);
  const abortRef = useRef(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function sendMessage(question, documentId, previous = messages) {
    const controller = new AbortController();
    abortRef.current = controller;
    let answer = "";
    let isGeneral = false;

    function showReply(reply) {
      setMessages([
        ...previous,
        { role: "user", content: question },
        { role: "assistant", isGeneral, ...reply },
      ]);
    }

    setGenerating(true);
    showReply({ content: "", status: "streaming" });

    const body = conversationId
      ? { message: question, conversationId }
      : { message: question, documentId };

    try {
      const events = api.stream("/api/chat", body, {
        signal: controller.signal,
      });

      for await (const event of events) {
        if (event.type === "general") {
          isGeneral = true;
        } else if (event.type === "text") {
          answer += event.text;
          showReply({ content: answer, status: "streaming" });
        } else if (event.type === "error") {
          throw new ApiError(0, event.message);
        } else if (event.type === "done") {
          setConversationId(event.conversation._id);
          showReply({
            content: event.message.content,
            sources: event.message.sources,
            isGeneral: event.message.isGeneral,
            status: "done",
          });
          return event.message;
        }
      }

      throw new ApiError(0, "The answer was interrupted. Please try again.");
    } catch (err) {
      const stopped = err.name === "AbortError";

      if (answer) {
        showReply({
          content: answer,
          status: "incomplete",
          notice: stopped ? "You stopped this answer." : err.message,
        });
        return true;
      }

      setMessages(previous);
      if (!stopped) toast.error(err.message, { position: "top-center" });
      return false;
    } finally {
      abortRef.current = null;
      setGenerating(false);
    }
  }

  function stop() {
    abortRef.current?.abort();
  }

  function reset() {
    setMessages([]);
    setConversationId(null);
  }

  return { messages, generating, sendMessage, stop, reset };
}
