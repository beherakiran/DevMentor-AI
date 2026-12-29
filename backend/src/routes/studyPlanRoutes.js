import { Router } from "express";
import { createStudyPlan } from "../controllers/studyPlanController.js";
import { protect } from "../middleware/authMiddleware.js";
import { aiLimiter } from "../middleware/rateLimitMiddleware.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import { generateStudyPlanSchema } from "../validators/studyPlanValidators.js";

const router = Router();

router.use(protect);

router.post(
  "/generate",
  aiLimiter,
  validateBody(generateStudyPlanSchema),
  createStudyPlan,
);

export default router;
