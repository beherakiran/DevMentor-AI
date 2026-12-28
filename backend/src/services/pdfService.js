import { PDFParse } from "pdf-parse";
import ApiError from "../utils/ApiError.js";

const MAX_PAGES = 300;

export const extractPages = async (buffer) => {
  const parser = new PDFParse({ data: buffer });

  let result;
  try {
    result = await parser.getText({ first: MAX_PAGES });
  } catch (err) {
    if (err.name === "PasswordException") {
      throw new ApiError(422, "Password-protected PDFs are not supported");
    }
    console.error("PDF parsing failed:", err.message);
    throw new ApiError(422, "This PDF could not be read. It may be corrupted");
  } finally {
    await parser.destroy();
  }

  if (result.total > MAX_PAGES) {
    throw new ApiError(422, `PDFs can have at most ${MAX_PAGES} pages`);
  }
  return result.pages;
};

const splitText = (text, size, overlap) => {
  const pieces = [];
  let start = 0;

  while (start < text.length) {
    let end = Math.min(start + size, text.length);

    if (end < text.length) {
      const lastSpace = text.lastIndexOf(" ", end);
      if (lastSpace > start + overlap) end = lastSpace;
    }
    pieces.push(text.slice(start, end));
    if (end === text.length) break;

    const nextWord = text.indexOf(" ", end - overlap) + 1;
    start = nextWord > 0 && nextWord <= end ? nextWord : end - overlap;
  }
  return pieces;
};

export const chunkPages = (pages) => {
  const size = Number(process.env.CHUNK_SIZE ?? 2000);
  const overlap = Number(process.env.CHUNK_OVERLAP ?? 200);

  return pages
    .flatMap(({ num, text }) =>
      splitText(text.replace(/\s+/g, " ").trim(), size, overlap).map(
        (piece) => ({ page: num, text: piece }),
      ),
    )
    .map((chunk, index) => ({ ...chunk, index }));
};
