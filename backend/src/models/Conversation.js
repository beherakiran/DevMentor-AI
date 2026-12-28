import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    document: { type: mongoose.ObjectId, ref: "Document", default: null },
  },
  { timestamps: true, versionKey: false }
);

conversationSchema.index({ user: 1, updatedAt: -1 });

export default mongoose.model("Conversation", conversationSchema);
