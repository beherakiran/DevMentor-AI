import mongoose from "mongoose";

const answerSchema = new mongoose.Schema(
  {
    question: { type: mongoose.ObjectId, required: true },
    selectedIndex: { type: Number, default: null },
    isCorrect: { type: Boolean, required: true },
  },
  { _id: false },
);

const quizAttemptSchema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: "User", required: true },
    quiz: { type: mongoose.ObjectId, ref: "Quiz", required: true },
    answers: [answerSchema],
    score: { type: Number, required: true },
    total: { type: Number, required: true },
  },
  { timestamps: true, versionKey: false },
);

quizAttemptSchema.index({ user: 1, createdAt: -1 });

export default mongoose.model("QuizAttempt", quizAttemptSchema);
