import Quiz from "../models/Quiz.js";
import QuizAttempt from "../models/QuizAttempt.js";
import { generateQuestions, gradeAnswers } from "../services/studyService.js";
import ApiError from "../utils/ApiError.js";
import { sendSuccess } from "../utils/ApiResponse.js";

const HIDDEN_FIELDS = "+questions.correctIndex +questions.explanation";

const findOwnedQuiz = async (id, userId, fields = "") => {
  const quiz = await Quiz.findOne({ _id: id, user: userId }).select(fields);
  if (!quiz) throw new ApiError(404, "Quiz not found");
  return quiz;
};

export const createQuiz = async (req, res) => {
  const { topic } = req.body;
  const { document, questions } = await generateQuestions({
    ...req.body,
    userId: req.user._id,
  });

  const { _id } = await Quiz.create({
    user: req.user._id,
    document: document._id,
    title: topic ? `${document.title}: ${topic}` : document.title,
    questions,
  });

  // A created document still contains the correct answers, a fetched one does not
  const quiz = await findOwnedQuiz(_id, req.user._id);
  sendSuccess(res, 201, "Quiz generated successfully", { quiz });
};

export const getQuizzes = async (req, res) => {
  const quizzes = await Quiz.find({ user: req.user._id }).sort("-createdAt");
  sendSuccess(res, 200, "Quizzes fetched successfully", { quizzes });
};

export const getQuiz = async (req, res) => {
  const quiz = await findOwnedQuiz(req.params.id, req.user._id);
  sendSuccess(res, 200, "Quiz fetched successfully", { quiz });
};

export const deleteQuiz = async (req, res) => {
  const quiz = await findOwnedQuiz(req.params.id, req.user._id);
  await QuizAttempt.deleteMany({ user: req.user._id, quiz: quiz._id });
  await quiz.deleteOne();
  sendSuccess(res, 200, "Quiz deleted successfully");
};

export const submitAttempt = async (req, res) => {
  const quiz = await findOwnedQuiz(req.params.id, req.user._id, HIDDEN_FIELDS);
  const answers = gradeAnswers(quiz.questions, req.body.answers);

  const attempt = await QuizAttempt.create({
    user: req.user._id,
    quiz: quiz._id,
    answers,
    score: answers.filter((answer) => answer.isCorrect).length,
    total: quiz.questions.length,
  });
  sendSuccess(res, 201, "Quiz submitted successfully", {
    attempt,
    questions: quiz.questions,
  });
};

export const getAttempts = async (req, res) => {
  const attempts = await QuizAttempt.find({ user: req.user._id })
    .sort("-createdAt")
    .populate("quiz", "title document");
  sendSuccess(res, 200, "Quiz attempts fetched successfully", { attempts });
};
