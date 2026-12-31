import mongoose from "mongoose";

const sourceSchema = new mongoose.Schema(
  {
    number: { type: Number, required: true },
    document: { type: mongoose.ObjectId, ref: "Document", required: true },
    title: { type: String, required: true },
    page: { type: Number, required: true },
  },
  { _id: false },
);

const messageSchema = new mongoose.Schema(
  {
    user: { type: mongoose.ObjectId, ref: "User", required: true },
    conversation: {
      type: mongoose.ObjectId,
      ref: "Conversation",
      required: true,
    },
    role: { type: String, enum: ["user", "assistant"], required: true },
    content: { type: String, required: true },
    sources: [sourceSchema],
    isGeneral: { type: Boolean, default: false }, // not based on documents
  },
  { timestamps: true, versionKey: false },
);

messageSchema.index({ conversation: 1, _id: 1 });

export default mongoose.model("Message", messageSchema);
