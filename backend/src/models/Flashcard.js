import mongoose from "mongoose";

const flashcardSchema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: "User", required: true },
    document: { type: mongoose.ObjectId, ref: "Document", default: null },
    topic: { type: String, default: "" },
    question: { type: String, required: true },
    answer: { type: String, required: true },
    status: { type: String, enum: ["new", "known", "unknown"], default: "new" },
    lastReviewedAt: { type: Date, default: null },
  },
  { timestamps: true, versionKey: false }
);

flashcardSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("Flashcard", flashcardSchema);
