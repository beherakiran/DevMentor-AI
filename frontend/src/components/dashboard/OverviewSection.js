"use client";

import {
  CalendarDays,
  ClipboardList,
  FileText,
  Layers,
} from "@/components/icons";
import { useApiData } from "@/hooks/useApiData";
import ErrorState from "./ErrorState";
import OverviewCard from "./OverviewCard";

export default function OverviewSection() {
  const documentsApi = useApiData("/api/documents");
  const flashcardsApi = useApiData("/api/flashcards");
  const quizzesApi = useApiData("/api/quizzes");
  const tasksApi = useApiData("/api/study-plans/tasks");

  const tasks = tasksApi.data?.tasks;
  const completed = tasks?.filter((task) => task.status === "completed").length;

  const failed = [documentsApi, flashcardsApi, quizzesApi, tasksApi].filter(
    (request) => request.error,
  );

  function getStatus({ data, error }) {
    if (error) return "error";
    return data ? "ready" : "loading";
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <OverviewCard
          label="Uploaded Documents"
          icon={FileText}
          accent="documents"
          status={getStatus(documentsApi)}
          value={documentsApi.data?.documents.length}
        />
        <OverviewCard
          label="Flashcards"
          icon={Layers}
          accent="flashcards"
          status={getStatus(flashcardsApi)}
          value={flashcardsApi.data?.flashcards.length}
        />
        <OverviewCard
          label="Quizzes"
          icon={ClipboardList}
          accent="quizzes"
          status={getStatus(quizzesApi)}
          value={quizzesApi.data?.quizzes.length}
        />
        <OverviewCard
          label="Study Tasks"
          icon={CalendarDays}
          accent="studyPlan"
          status={getStatus(tasksApi)}
          value={tasks?.length}
          note={tasks?.length > 0 ? `${completed} completed` : undefined}
        />
      </div>

      {failed.length > 0 && (
        <ErrorState
          title="Some of your overview could not be loaded"
          error={failed[0].error}
          onRetry={() => failed.forEach((request) => request.reload())}
        />
      )}
    </div>
  );
}
