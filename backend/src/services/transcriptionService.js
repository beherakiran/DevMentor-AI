import Groq, { toFile } from "groq-sdk";
import ApiError from "../utils/ApiError.js";

const MODEL = "whisper-large-v3-turbo";
const TIMEOUT_MS = 30_000;

const EXTENSIONS = {
  "audio/webm": "webm",
  "audio/mp4": "mp4",
  "audio/ogg": "ogg",
  "audio/wav": "wav",
};

// For silence, Whisper often returns only punctuation or an invented "Thank you."
const isSpeech = (text) =>
  /[\p{L}\p{N}]/u.test(text) && !/^thank you[.!]?$/i.test(text);

const toTranscriptionError = (err) => {
  console.error("Groq transcription failed:", err.status, err.message);

  if (err.status === 429) {
    return new ApiError(
      429,
      "The transcription limit was reached. Please wait a minute and try again",
    );
  }
  if (err.status === 400) {
    return new ApiError(
      422,
      "This recording could not be read. Please record it again",
    );
  }
  return new ApiError(
    502,
    "The transcription service is unavailable. Please try again later",
  );
};

export const transcribeAudio = async ({ buffer, mimetype }) => {
  if (!process.env.GROQ_API_KEY) {
    throw new ApiError(503, "Voice transcription is not set up on the server");
  }

  let result;
  try {
    const groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
      timeout: TIMEOUT_MS,
      maxRetries: 0,
    });
    result = await groq.audio.transcriptions.create({
      file: await toFile(buffer, `recording.${EXTENSIONS[mimetype]}`, {
        type: mimetype,
      }),
      model: MODEL,
      temperature: 0,
    });
  } catch (err) {
    throw toTranscriptionError(err);
  }

  const text = result.text.trim();
  if (!isSpeech(text)) {
    throw new ApiError(
      422,
      "No speech was heard. Please speak clearly and try again",
    );
  }
  return text;
};
