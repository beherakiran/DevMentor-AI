import { Router } from "express";
import { createTranscription } from "../controllers/voiceController.js";
import { protect } from "../middleware/authMiddleware.js";
import { aiLimiter } from "../middleware/rateLimitMiddleware.js";
import { uploadAudio } from "../middleware/uploadMiddleware.js";

const router = Router();

router.use(protect);

router.post("/transcribe", aiLimiter, uploadAudio, createTranscription);

export default router;
