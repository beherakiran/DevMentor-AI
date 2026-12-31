"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import {
  CircleCheck,
  CircleQuestionMark,
  FileText,
  Trash2,
} from "@/components/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { api } from "@/lib/api";
import FlipCard from "./FlipCard";

const badges = {
  new: { label: "New", styles: "bg-documents-soft text-documents" },
  known: { label: "Known", styles: "bg-flashcards-soft text-flashcards" },
  unknown: { label: "Unknown", styles: "bg-quizzes-soft text-quizzes" },
};

const reviewOptions = [
  { status: "unknown", label: "Unknown", icon: CircleQuestionMark },
  { status: "known", label: "Known", icon: CircleCheck },
];

export default function FlashcardItem({
  card,
  documentTitle,
  onUpdated,
  onDelete,
}) {
  const [saving, setSaving] = useState(false);
  const badge = badges[card.status];

  async function handleReview(status) {
    if (status === card.status) return;
    setSaving(true);

    try {
      const data = await api.patch(`/api/flashcards/${card._id}`, { status });
      onUpdated(data.flashcard);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card
      as="li"
      className="relative flex flex-col gap-4 p-4 transition hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <div className="min-w-0 flex-1">
          <span
            className={`inline-block rounded-md px-2 py-0.5 text-xs font-semibold ${badge.styles}`}
          >
            {badge.label}
          </span>
          <p className="mt-2 flex items-center gap-1.5 text-xs text-muted">
            <FileText className="size-3.5" />
            <span className="truncate">{documentTitle}</span>
          </p>
          {card.topic && (
            <p className="mt-1 text-xs wrap-anywhere text-muted">
              Topic: {card.topic}
            </p>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Delete flashcard: ${card.question}`}
          onClick={onDelete}
        >
          <Trash2 />
        </Button>
      </div>

      <FlipCard question={card.question} answer={card.answer} />

      <div
        role="group"
        aria-label="Do you know this card?"
        className="grid grid-cols-2 gap-2"
      >
        {reviewOptions.map(({ status, label, icon: Icon }) => {
          const selected = card.status === status;

          return (
            <button
              key={status}
              type="button"
              aria-pressed={selected}
              disabled={saving}
              onClick={() => handleReview(status)}
              className={`flex cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-60 ${
                selected
                  ? `border-current ${badges[status].styles}`
                  : "border-slate-300 bg-white text-slate-700 hover:bg-canvas"
              }`}
            >
              <Icon className="size-4" />
              {label}
            </button>
          );
        })}
      </div>
    </Card>
  );
}
