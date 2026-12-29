import mongoose from "mongoose";
import Document from "../models/Document.js";
import DocumentChunk from "../models/DocumentChunk.js";
import { embedChunks } from "../services/embeddingService.js";
import { chunkPages, extractPages } from "../services/pdfService.js";
import ApiError from "../utils/ApiError.js";
import { sendSuccess } from "../utils/ApiResponse.js";

const MAX_CHUNKS = 90;

const findOwnedDocument = async (req) => {
  const document = await Document.findOne({
    _id: req.params.id,
    user: req.user._id,
  });
  if (!document) throw new ApiError(404, "Document not found");
  return document;
};

export const uploadDocument = async (req, res) => {
  const { buffer, originalname, size } = req.file;

  const pages = await extractPages(buffer);
  const chunks = chunkPages(pages);
  if (chunks.length === 0) {
    throw new ApiError(
      422,
      "No text found. Scanned or image-only PDFs are not supported",
    );
  }

  if (chunks.length > MAX_CHUNKS) {
    throw new ApiError(
      422,
      "This PDF has too much text. Please split it into smaller files",
    );
  }

  const title = originalname.replace(/\.pdf$/i, "") || "Untitled";
  const embeddings = await embedChunks(title, chunks);

  const owner = { user: req.user._id, document: new mongoose.Types.ObjectId() };

  let document;
  try {
    await DocumentChunk.insertMany(
      chunks.map((chunk, i) => ({
        ...chunk,
        ...owner,
        embedding: embeddings[i],
      })),
    );
    document = await Document.create({
      _id: owner.document,
      user: owner.user,
      title,
      size,
      pageCount: pages.length,
      chunkCount: chunks.length,
    });
  } catch (err) {
    await DocumentChunk.deleteMany(owner);
    throw err;
  }

  sendSuccess(res, 201, "Document uploaded successfully", { document });
};

export const getDocuments = async (req, res) => {
  const documents = await Document.find({ user: req.user._id }).sort(
    "-createdAt",
  );
  sendSuccess(res, 200, "Documents fetched successfully", { documents });
};

export const getDocument = async (req, res) => {
  const document = await findOwnedDocument(req);
  sendSuccess(res, 200, "Document fetched successfully", { document });
};

export const deleteDocument = async (req, res) => {
  const document = await findOwnedDocument(req);

  await DocumentChunk.deleteMany({
    user: req.user._id,
    document: document._id,
  });
  await document.deleteOne();

  sendSuccess(res, 200, "Document deleted successfully");
};
