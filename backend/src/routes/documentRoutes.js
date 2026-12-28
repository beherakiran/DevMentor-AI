import { Router } from "express";
import {
  deleteDocument,
  getDocument,
  getDocuments,
  uploadDocument,
} from "../controllers/documentController.js";
import { protect } from "../middleware/authMiddleware.js";
import { aiLimiter } from "../middleware/rateLimitMiddleware.js";
import { uploadPdf } from "../middleware/uploadMiddleware.js";

const router = Router();

router.use(protect);

router.post("/upload", aiLimiter, uploadPdf, uploadDocument);
router.get("/", getDocuments);
router.get("/:id", getDocument);
router.delete("/:id", deleteDocument);

export default router;
