import { embed, embedMany } from "ai";
import { embeddingModel, EMBEDDING_DIMENSIONS } from "../config/ai.js";
import { toAiError } from "../utils/aiError.js";

const providerOptions = {
  google: { outputDimensionality: EMBEDDING_DIMENSIONS },
};

export const embedChunks = async (title, chunks) => {
  try {
    const { embeddings } = await embedMany({
      model: embeddingModel,
      values: chunks.map((chunk) => `title: ${title} | text: ${chunk.text}`),
      providerOptions,
      maxRetries: 0,
    });
    return embeddings;
  } catch (err) {
    throw toAiError(err);
  }
};

export const embedQuestion = async (question) => {
  try {
    const { embedding } = await embed({
      model: embeddingModel,
      value: `task: search result | query: ${question}`,
      providerOptions,
    });
    return embedding;
  } catch (err) {
    throw toAiError(err);
  }
};
