import mongoose from "mongoose";
import { EMBEDDING_DIMENSIONS } from "../config/ai.js";

export const VECTOR_INDEX = "chunk_vector_index";

const documentChunkSchema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: "User", required: true },
    document: { type: mongoose.ObjectId, ref: "Document", required: true },
    page: { type: Number, required: true },
    index: { type: Number, required: true },
    text: { type: String, required: true },
    embedding: { type: [Number], required: true, select: false },
  },
  { versionKey: false },
);

documentChunkSchema.index({ user: 1, document: 1, index: 1 });

documentChunkSchema.searchIndex({
  name: VECTOR_INDEX,
  type: "vectorSearch",
  definition: {
    fields: [
      {
        type: "vector",
        path: "embedding",
        numDimensions: EMBEDDING_DIMENSIONS,
        similarity: "cosine",
      },
      { type: "filter", path: "user" },
      { type: "filter", path: "document" },
    ],
  },
});

export default mongoose.model("DocumentChunk", documentChunkSchema);
