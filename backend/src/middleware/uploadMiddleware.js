import multer from "multer";
import ApiError from "../utils/ApiError.js";

const MAX_SIZE_MB = 10;

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_SIZE_MB * 1024 * 1024, files: 1 },
  defParamCharset: "utf8",
  fileFilter: (req, file, cb) => {
    const isPdf = file.mimetype === "application/pdf";
    cb(isPdf ? null : new ApiError(415, "Only PDF files are allowed"), isPdf);
  },
}).single("file");

export const uploadPdf = (req, res, next) => {
  upload(req, res, (err) => {
    if (err?.code === "LIMIT_FILE_SIZE") {
      return next(
        new ApiError(413, `PDF must be smaller than ${MAX_SIZE_MB} MB`),
      );
    }
    if (err instanceof ApiError) return next(err);
    if (err) {
      return next(
        new ApiError(400, 'Upload failed. Send one PDF in the "file" field'),
      );
    }
    if (!req.file) {
      return next(new ApiError(400, 'Please attach a PDF in the "file" field'));
    }

    if (!req.file.buffer.subarray(0, 1024).includes("%PDF-")) {
      return next(new ApiError(415, "This file is not a valid PDF"));
    }
    next();
  });
};

const AUDIO_TYPES = ["audio/webm", "audio/mp4", "audio/ogg", "audio/wav"];

const audioUpload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_SIZE_MB * 1024 * 1024, files: 1 },
  fileFilter: (req, file, cb) => {
    const isAudio = AUDIO_TYPES.includes(file.mimetype);
    cb(
      isAudio ? null : new ApiError(415, "This audio format is not supported"),
      isAudio,
    );
  },
}).single("audio");

export const uploadAudio = (req, res, next) => {
  audioUpload(req, res, (err) => {
    if (err?.code === "LIMIT_FILE_SIZE") {
      return next(
        new ApiError(413, `The recording must be smaller than ${MAX_SIZE_MB} MB`),
      );
    }
    if (err instanceof ApiError) return next(err);
    if (err) {
      return next(
        new ApiError(
          400,
          'Upload failed. Send one recording in the "audio" field',
        ),
      );
    }
    if (!req.file?.size) {
      return next(new ApiError(400, "The recording is empty"));
    }
    next();
  });
};
