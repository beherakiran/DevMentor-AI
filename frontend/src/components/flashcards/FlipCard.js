"use client";

import { useState } from "react";
import { RotateCcw } from "@/components/icons";

const faceStyles =
  "col-start-1 row-start-1 flex flex-col rounded-lg border p-4 backface-hidden";

function Face({ label, text, hint, hidden, className }) {
  return (
    <span aria-hidden={hidden} className={`${faceStyles} ${className}`}>
      <span className="text-xs font-semibold text-flashcards">{label}</span>
      <span className="my-3 flex-1 wrap-anywhere whitespace-pre-line text-ink">
        {text}
      </span>
      <span className="flex items-center gap-1.5 text-xs font-medium text-flashcards">
        <RotateCcw className="size-3.5" />
        {hint}
      </span>
    </span>
  );
}

export default function FlipCard({ question, answer }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setFlipped(!flipped)}
        className="flex flex-1 cursor-pointer rounded-lg text-left perspective-distant focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <span
          className={`grid min-h-44 w-full transition-transform duration-500 transform-3d motion-reduce:transition-none ${
            flipped ? "rotate-y-180" : ""
          }`}
        >
          <Face
            label="Question"
            text={question}
            hint="Show answer"
            hidden={flipped}
            className="border-transparent bg-flashcards-soft font-medium"
          />
          <Face
            label="Answer"
            text={answer}
            hint="Show question"
            hidden={!flipped}
            className="rotate-y-180 border-line bg-white"
          />
        </span>
      </button>
      <p aria-live="polite" className="sr-only">
        {flipped && `Answer: ${answer}`}
      </p>
    </>
  );
}
