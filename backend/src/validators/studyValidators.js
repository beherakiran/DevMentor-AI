import { z } from "zod";
import { objectId } from "./chatValidators.js";

const generateSchema = ({ defaultCount, maxCount }) =>
  z.object({
    documentId: objectId("documentId", "documentId is required"),
    topic: z
      .string("Topic must be text")
      .trim()
      .max(100, "Topic must be at most 100 characters")
      .default(""),
    count: z
      .int("Count must be a whole number")
      .min(1, "Count must be at least 1")
      .max(maxCount, `Count must be at most ${maxCount}`)
      .default(defaultCount),
  });

export const generateFlashcardsSchema = generateSchema({
  defaultCount: 10,
  maxCount: 20,
});

export const generateQuizSchema = generateSchema({
  defaultCount: 5,
  maxCount: 15,
});

export const flashcardStatusSchema = z.object({
  status: z.enum(["known", "unknown"], "Status must be known or unknown"),
});

export const quizAttemptSchema = z.object({
  answers: z
    .array(
      z.object(
        {
          question: objectId("question", "question is required").toLowerCase(),
          selectedIndex: z
            .int("selectedIndex must be a whole number")
            .min(0, "selectedIndex is not a valid option")
            .nullish(),
        },
        "Each answer must be an object",
      ),
      "Answers must be a list",
    )
    .refine(
      (answers) => answers.some((a) => Number.isInteger(a.selectedIndex)),
      "Answer at least one question",
    )
    .refine(
      (answers) => new Set(answers.map((a) => a.question)).size === answers.length,
      "Each question can be answered only once",
    ),
});
