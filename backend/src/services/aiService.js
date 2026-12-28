import { streamText } from "ai";
import { chatModel } from "../config/ai.js";
import { toAiError } from "../utils/aiError.js";

export async function* streamAnswer({ instructions, messages, abortSignal }) {
  const { stream } = streamText({
    model: chatModel,
    instructions,
    messages,
    abortSignal,
    onError: () => {}, 
  });

  for await (const part of stream) {
    if (part.type === "text-delta") yield part.text;
    if (part.type === "error") throw toAiError(part.error);
  }
}
