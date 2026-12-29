import { tool } from "ai";
import { z } from "zod";
import Document from "../models/Document.js";
import Flashcard from "../models/Flashcard.js";
import QuizAttempt from "../models/QuizAttempt.js";
import StudyTask from "../models/StudyTask.js";
import { studyTasksSchema, toDueDate } from "../validators/studyPlanValidators.js";

const MAX_DOCUMENTS = 50;
const LATEST_SCORES = 5;

const noInput = z.object({});

const toPercentage = ({ score, total }) => Math.round((score / total) * 100);

const getUserDocuments = async (userId) => {
  const documents = await Document.find({ user: userId })
    .sort("-createdAt")
    .limit(MAX_DOCUMENTS);

  return {
    documents: documents.map(({ title, pageCount, chunkCount, createdAt }) => ({
      title,
      pageCount,
      chunkCount,
      createdAt,
    })),
  };
};

const getFlashcardProgress = async (userId) => {
  const count = (status) => Flashcard.countDocuments({ user: userId, status });
  const [newCards, known, unknown] = await Promise.all([
    count("new"),
    count("known"),
    count("unknown"),
  ]);
  return { new: newCards, known, unknown };
};

const getQuizPerformance = async (userId) => {
  const attempts = await QuizAttempt.find({ user: userId })
    .sort("-createdAt")
    .populate({ path: "quiz", select: "title", match: { user: userId } });

  if (attempts.length === 0) {
    return { totalAttempts: 0, averagePercentage: null, latestScores: [] };
  }

  const percentages = attempts.map(toPercentage);
  const sum = percentages.reduce((total, value) => total + value, 0);

  return {
    totalAttempts: attempts.length,
    averagePercentage: Math.round(sum / attempts.length),
    latestScores: attempts.slice(0, LATEST_SCORES).map((attempt, i) => ({
      quizTitle: attempt.quiz?.title ?? "Deleted quiz",
      score: attempt.score,
      total: attempt.total,
      percentage: percentages[i],
      attemptedAt: attempt.createdAt,
    })),
  };
};

// Builds the tools for one request. userId comes from req.user._id and is not
// part of any inputSchema, so the AI can neither see it nor change it.
// `result` tells the agent what happened: the saved plan or a database error.
export const createStudyPlanTools = ({ userId, startDate, result }) => {
  // The AI SDK sends tool errors to the model. Keep the real error on our side.
  const run = (work) => async (input) => {
    try {
      return await work(input);
    } catch (err) {
      result.error = err;
      throw new Error("The tool failed");
    }
  };

  return {
    getUserDocuments: tool({
      description: "Get the study documents the user has uploaded",
      inputSchema: noInput,
      execute: run(() => getUserDocuments(userId)),
    }),

    getFlashcardProgress: tool({
      description: "Count the user's new, known and unknown flashcards",
      inputSchema: noInput,
      execute: run(() => getFlashcardProgress(userId)),
    }),

    getQuizPerformance: tool({
      description: "Get the user's quiz attempts, average and latest scores",
      inputSchema: noInput,
      execute: run(() => getQuizPerformance(userId)),
    }),

    createStudyTasks: tool({
      description:
        "Save the finished study plan. Call this once, with the tasks of every day",
      inputSchema: studyTasksSchema(startDate),
      execute: run(async ({ tasks, ...plan }) => {
        // The AI can call a tool twice in one step. Save only the first plan.
        if (result.plan) return { message: "The plan is already saved" };
        result.plan = plan;

        result.tasks = await StudyTask.insertMany(
          tasks.map(({ title, description, durationMinutes, dueDate }) => ({
            user: userId,
            title,
            description: `${description} (Duration: ${durationMinutes} minutes)`,
            dueDate: toDueDate(dueDate),
          })),
        );
        return { savedTasks: result.tasks.length };
      }),
    }),
  };
};
