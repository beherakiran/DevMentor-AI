import { Router } from "express";
import {
  createQuiz,
  deleteQuiz,
  getAttempts,
  getQuiz,
  getQuizzes,
  submitAttempt,
} from "../controllers/quizController.js";
import { protect } from "../middleware/authMiddleware.js";
import { aiLimiter } from "../middleware/rateLimitMiddleware.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import {
  generateQuizSchema,
  quizAttemptSchema,
} from "../validators/studyValidators.js";

const router = Router();

router.use(protect);

router.post("/generate", aiLimiter, validateBody(generateQuizSchema), createQuiz);
router.get("/", getQuizzes);
router.get("/attempts", getAttempts); // must stay above /:id
router.get("/:id", getQuiz);
router.delete("/:id", deleteQuiz);
router.post("/:id/attempts", validateBody(quizAttemptSchema), submitAttempt);

export default router;
