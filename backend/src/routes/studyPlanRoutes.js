import { Router } from "express";
import {
  createStudyPlan,
  deleteStudyTask,
  getStudyTasks,
  updateStudyTask,
} from "../controllers/studyPlanController.js";
import { protect } from "../middleware/authMiddleware.js";
import { aiLimiter } from "../middleware/rateLimitMiddleware.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import {
  generateStudyPlanSchema,
  updateStudyTaskSchema,
} from "../validators/studyPlanValidators.js";

const router = Router();

router.use(protect);

router.post(
  "/generate",
  aiLimiter,
  validateBody(generateStudyPlanSchema),
  createStudyPlan,
);
router.get("/tasks", getStudyTasks);
router.patch(
  "/tasks/:id",
  validateBody(updateStudyTaskSchema),
  updateStudyTask,
);
router.delete("/tasks/:id", deleteStudyTask);

export default router;
