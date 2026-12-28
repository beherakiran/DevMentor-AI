import mongoose from "mongoose";

const questionSchema = new mongoose.Schema({
  question: { type: String, required: true },
  options: { type: [String], required: true },
  correctIndex: { type: Number, required: true, select: false },
  explanation: { type: String, required: true, select: false },
});

const quizSchema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: "User", required: true },
    document: { type: mongoose.ObjectId, ref: "Document", default: null },
    title: { type: String, required: true },
    questions: [questionSchema],
  },
  { timestamps: true, versionKey: false },
);

quizSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("Quiz", quizSchema);
