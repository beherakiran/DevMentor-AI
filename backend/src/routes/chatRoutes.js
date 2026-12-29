import { Router } from "express";
import {
  deleteConversation,
  getConversationById,
  getConversations,
  sendMessage,
} from "../controllers/chatController.js";
import { protect } from "../middleware/authMiddleware.js";
import { aiLimiter } from "../middleware/rateLimitMiddleware.js";
import { validateBody } from "../middleware/validateMiddleware.js";
import { chatSchema } from "../validators/chatValidators.js";

const router = Router();

router.use(protect);

router.post("/", aiLimiter, validateBody(chatSchema), sendMessage);
router.get("/conversations", getConversations);
router.get("/conversations/:id", getConversationById);
router.delete("/conversations/:id", deleteConversation);

export default router;
