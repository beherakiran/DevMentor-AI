import mongoose from "mongoose";

const studyTaskSchema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    dueDate: { type: Date, required: true },
    status: { type: String, enum: ["pending", "completed"], default: "pending" },
  },
  { timestamps: true, versionKey: false }
);

studyTaskSchema.index({ user: 1, dueDate: 1 });

export default mongoose.model("StudyTask", studyTaskSchema);
