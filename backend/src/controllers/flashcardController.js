import Flashcard from "../models/Flashcard.js";
import { generateFlashcards } from "../services/studyService.js";
import ApiError from "../utils/ApiError.js";
import { sendSuccess } from "../utils/ApiResponse.js";

export const createFlashcards = async (req, res) => {
  const { document, flashcards: generated } = await generateFlashcards({
    ...req.body,
    userId: req.user._id,
  });

  const flashcards = await Flashcard.insertMany(
    generated.map((card) => ({
      ...card,
      user: req.user._id,
      document: document._id,
      topic: req.body.topic,
    })),
  );
  sendSuccess(res, 201, "Flashcards generated successfully", { flashcards });
};

export const getFlashcards = async (req, res) => {
  const { documentId, status } = req.query;

  const filter = { user: req.user._id };
  if (documentId) filter.document = documentId;
  if (status) filter.status = status;

  const flashcards = await Flashcard.find(filter).sort("-createdAt _id");
  sendSuccess(res, 200, "Flashcards fetched successfully", { flashcards });
};

export const updateFlashcardStatus = async (req, res) => {
  const flashcard = await Flashcard.findOneAndUpdate(
    { _id: req.params.id, user: req.user._id },
    { status: req.body.status, lastReviewedAt: new Date() },
    { returnDocument: "after" },
  );
  if (!flashcard) throw new ApiError(404, "Flashcard not found");
  sendSuccess(res, 200, "Flashcard updated successfully", { flashcard });
};

export const deleteFlashcard = async (req, res) => {
  const flashcard = await Flashcard.findOneAndDelete({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!flashcard) throw new ApiError(404, "Flashcard not found");
  sendSuccess(res, 200, "Flashcard deleted successfully");
};
