"use client";

import Link from "next/link";
import { CalendarDays } from "@/components/icons";
import { buttonStyles } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import { formatPlanDate } from "@/lib/studyPlan";
import EmptyState from "./EmptyState";
import ErrorState from "./ErrorState";

const PREVIEW_COUNT = 3;

export default function StudyPlanPreview() {
  const { data, error, reload } = useApiData("/api/study-plans/tasks");

  if (error) {
    return (
      <ErrorState
        title="Your study tasks could not be loaded"
        error={error}
        onRetry={reload}
      />
    );
  }

  if (!data) {
    return (
      <>
        <p role="status" className="sr-only">
          Loading your study tasks...
        </p>
        <Skeleton className="min-h-64 flex-1" />
      </>
    );
  }

  const pending = data.tasks.filter((task) => task.status === "pending");
  const link = (
    <Link href="/study-plan" className={`mt-5 ${buttonStyles()}`}>
      Go to Study Plan
    </Link>
  );

  if (pending.length === 0) {
    const finished = data.tasks.length > 0;
    return (
      <EmptyState
        icon={CalendarDays}
        accent="studyPlan"
        title={finished ? "All tasks completed" : "No study tasks yet"}
        description={
          finished
            ? "Create another study plan to keep learning."
            : "A study plan breaks your goal into small daily tasks."
        }
        className="flex-1"
      >
        {link}
      </EmptyState>
    );
  }

  return (
    <Card className="flex flex-1 flex-col p-5">
      <p className="text-sm text-muted">Next pending tasks</p>
      <ul className="mt-2 flex-1 divide-y divide-line">
        {pending.slice(0, PREVIEW_COUNT).map((task) => (
          <li key={task._id} className="py-3">
            <p className="font-medium wrap-anywhere text-ink">{task.title}</p>
            <p className="mt-0.5 text-sm text-muted">
              {formatPlanDate(task.dueDate, "medium")}
            </p>
          </li>
        ))}
      </ul>
      {link}
    </Card>
  );
}
