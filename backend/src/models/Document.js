import mongoose from "mongoose";

const documentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    size: { type: Number, required: true }, // bytes
    pageCount: { type: Number, required: true },
    chunkCount: { type: Number, required: true },
  },
  { timestamps: true, versionKey: false }
);

documentSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("Document", documentSchema);
