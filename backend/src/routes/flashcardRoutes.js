import { Router } from "express";
import {
  createFlashcards,
  deleteFlashcard,
  getFlashcards,
  updateFlashcardStatus,
} from "../controllers/flashcardController.js";
import { protect } from "../middleware/authMiddleware.js";
import { aiLimiter } from "../middleware/rateLimitMiddleware.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import {
  flashcardStatusSchema,
  generateFlashcardsSchema,
} from "../validators/studyValidators.js";

const router = Router();

router.use(protect);

router.post(
  "/generate",
  aiLimiter,
  validateBody(generateFlashcardsSchema),
  createFlashcards,
);
router.get("/", getFlashcards);
router.patch("/:id", validateBody(flashcardStatusSchema), updateFlashcardStatus);
router.delete("/:id", deleteFlashcard);

export default router;
