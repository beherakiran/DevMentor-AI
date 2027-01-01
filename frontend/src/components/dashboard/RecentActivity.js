"use client";

import {
  Activity,
  ClipboardList,
  FileText,
  Layers,
} from "@/components/icons";
import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import { formatDate } from "@/lib/documents";
import { accents } from "./accents";
import EmptyState from "./EmptyState";
import ErrorState from "./ErrorState";

const ACTIVITY_COUNT = 5;
const SAME_BATCH_MS = 2000;

// Cards do not store which generation they came from, but cards generated
// together share a document and topic and are saved within a few milliseconds.
// Expects the newest cards first, as the API returns them.
function groupFlashcards(flashcards) {
  const groups = [];
  const latestGroups = new Map();

  for (const card of flashcards) {
    const key = `${card.document}:${card.topic}`;
    const time = Date.parse(card.createdAt);
    const group = latestGroups.get(key);

    if (group && group.time - time <= SAME_BATCH_MS) {
      group.count += 1;
    } else {
      const newGroup = { card, time, count: 1 };
      latestGroups.set(key, newGroup);
      groups.push(newGroup);
    }
  }
  return groups;
}

function getRecentActivities({ documents, flashcards, attempts }) {
  const titles = new Map(documents.map((item) => [item._id, item.title]));

  return [
    ...documents.map((item) => ({
      id: `document-${item._id}`,
      icon: FileText,
      accent: "documents",
      label: "Uploaded a document",
      title: item.title,
      date: item.createdAt,
    })),
    ...groupFlashcards(flashcards).map(({ card, count }) => ({
      id: `flashcards-${card._id}`,
      icon: Layers,
      accent: "flashcards",
      label: `Generated ${count} ${count === 1 ? "flashcard" : "flashcards"}`,
      title: titles.get(card.document) ?? "Deleted document",
      date: card.createdAt,
    })),
    ...attempts.map((attempt) => ({
      id: `attempt-${attempt._id}`,
      icon: ClipboardList,
      accent: "quizzes",
      label: "Completed a quiz",
      title: attempt.quiz?.title ?? "Deleted quiz",
      score: `Score: ${attempt.score}/${attempt.total}`,
      date: attempt.createdAt,
    })),
  ]
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date))
    .slice(0, ACTIVITY_COUNT);
}

export default function RecentActivity() {
  const documentsApi = useApiData("/api/documents");
  const flashcardsApi = useApiData("/api/flashcards");
  const attemptsApi = useApiData("/api/quizzes/attempts");

  const requests = [documentsApi, flashcardsApi, attemptsApi];
  const failed = requests.filter((request) => request.error);

  if (failed.length > 0) {
    return (
      <ErrorState
        title="Your learning activity could not be loaded"
        error={failed[0].error}
        onRetry={() => failed.forEach((request) => request.reload())}
      />
    );
  }

  if (requests.some((request) => !request.data)) {
    return (
      <>
        <p role="status" className="sr-only">
          Loading your learning activity...
        </p>
        <Skeleton className="min-h-64 flex-1" />
      </>
    );
  }

  const activities = getRecentActivities({
    documents: documentsApi.data.documents,
    flashcards: flashcardsApi.data.flashcards,
    attempts: attemptsApi.data.attempts,
  });

  if (activities.length === 0) {
    return (
      <EmptyState
        icon={Activity}
        accent="documents"
        title="No activity to show yet"
        description="Your uploaded documents, generated flashcards and completed quizzes will appear here."
        className="flex-1"
      />
    );
  }

  return (
    <Card as="ul" className="flex-1 divide-y divide-line px-5 py-2">
      {activities.map(({ id, icon: Icon, accent, label, title, score, date }) => (
        <li key={id} className="flex items-start gap-4 py-3">
          <span className={`rounded-lg p-2.5 ${accents[accent]}`}>
            <Icon />
          </span>
          <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:justify-between sm:gap-4">
            <div className="min-w-0">
              <p className="font-medium text-ink">{label}</p>
              <p className="text-sm wrap-anywhere text-muted">{title}</p>
              {score && <p className="text-sm text-ink">{score}</p>}
            </div>
            <time dateTime={date} className="shrink-0 text-sm text-muted">
              {formatDate(date)}
            </time>
          </div>
        </li>
      ))}
    </Card>
  );
}
