import { createGoogle } from "@ai-sdk/google";

const google = createGoogle({ apiKey: process.env.GEMINI_API_KEY });

export const chatModel = google(
  process.env.GEMINI_CHAT_MODEL || "gemini-3.5-flash-lite",
);

export const embeddingModel = google.embedding("gemini-embedding-2");
export const EMBEDDING_DIMENSIONS = 1536;
