import { generateText, NoObjectGeneratedError, Output, streamText } from "ai";
import { chatModel } from "../config/ai.js";
import { toAiError } from "../utils/aiError.js";
import ApiError from "../utils/ApiError.js";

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

export const generateStructured = async ({ instructions, prompt, schema }) => {
  try {
    const { output } = await generateText({
      model: chatModel,
      instructions,
      prompt,
      output: Output.object({ schema }),
    });
    return output;
  } catch (err) {
    if (NoObjectGeneratedError.isInstance(err)) {
      console.error("Gemini returned invalid output:", err.cause?.message);
      throw new ApiError(502, "The AI returned an invalid response. Please try again");
    }
    throw toAiError(err);
  }
};
