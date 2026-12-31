"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import {
  CircleAlert,
  CircleCheck,
  CircleQuestionMark,
  RotateCcw,
} from "@/components/icons";
import Button, { buttonStyles } from "@/components/ui/Button";
import Card from "@/components/ui/Card";

const outcomes = {
  correct: {
    label: "Correct",
    icon: CircleCheck,
    styles: "bg-flashcards-soft text-flashcards",
  },
  incorrect: {
    label: "Incorrect",
    icon: CircleAlert,
    styles: "bg-red-50 text-red-700",
  },
  skipped: {
    label: "Skipped",
    icon: CircleQuestionMark,
    styles: "bg-quizzes-soft text-quizzes",
  },
};

function getOutcome(answer) {
  if (answer.isCorrect) return outcomes.correct;
  return answer.selectedIndex === null ? outcomes.skipped : outcomes.incorrect;
}

function getOptionStyles(isCorrect, isSelected) {
  if (isCorrect) return "border-flashcards bg-flashcards-soft";
  if (isSelected) return "border-red-300 bg-red-50";
  return "border-line";
}

function QuestionResult({ number, question, answer }) {
  const { label, icon: Icon, styles } = getOutcome(answer);

  return (
    <Card as="li" className="p-5">
      <p
        className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold ${styles}`}
      >
        <Icon className="size-4" />
        {label}
      </p>
      <h3 className="mt-3 font-medium wrap-anywhere whitespace-pre-line text-ink">
        {number}. {question.question}
      </h3>
      <ul className="mt-4 space-y-2">
        {question.options.map((option, index) => {
          const isCorrect = index === question.correctIndex;
          const isSelected = index === answer.selectedIndex;
          const notes = [
            isSelected && "Your answer",
            isCorrect && "Correct answer",
          ].filter(Boolean);

          return (
            <li
              key={index}
              className={`rounded-lg border px-4 py-3 text-ink ${getOptionStyles(isCorrect, isSelected)}`}
            >
              <span className="wrap-anywhere whitespace-pre-line">
                {option}
              </span>
              {notes.length > 0 && (
                <span className="mt-1 block text-xs font-semibold">
                  {notes.join(" · ")}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <p className="mt-4 rounded-lg bg-canvas px-4 py-3 text-sm wrap-anywhere text-ink">
        <span className="font-semibold">Explanation: </span>
        {question.explanation}
      </p>
    </Card>
  );
}

export default function QuizResults({ attempt, questions, onRetake }) {
  const headingRef = useRef(null);
  const answers = new Map(
    attempt.answers.map((answer) => [answer.question, answer]),
  );

  useEffect(() => {
    window.scrollTo(0, 0);
    headingRef.current.focus({ preventScroll: true });
  }, []);

  return (
    <>
      <Card className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className="text-sm font-medium text-muted outline-none"
          >
            Your score
          </h2>
          <p className="mt-1 text-3xl font-semibold text-ink">
            {attempt.score} out of {attempt.total}
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href="/quizzes"
            className={buttonStyles({ variant: "secondary" })}
          >
            Back to quizzes
          </Link>
          <Button className="gap-2" onClick={onRetake}>
            <RotateCcw className="size-4" />
            Retake quiz
          </Button>
        </div>
      </Card>

      <ol className="space-y-4">
        {questions.map((question, index) => (
          <QuestionResult
            key={question._id}
            number={index + 1}
            question={question}
            answer={answers.get(question._id)}
          />
        ))}
      </ol>
    </>
  );
}
