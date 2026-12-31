import { transcribeAudio } from "../services/transcriptionService.js";
import { sendSuccess } from "../utils/ApiResponse.js";

export const createTranscription = async (req, res) => {
  const text = await transcribeAudio(req.file);
  sendSuccess(res, 200, "Audio transcribed successfully", { text });
};
