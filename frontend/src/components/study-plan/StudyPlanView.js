"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import EmptyState from "@/components/dashboard/EmptyState";
import ErrorState from "@/components/dashboard/ErrorState";
import { CalendarDays } from "@/components/icons";
import Skeleton from "@/components/ui/Skeleton";
import { api, ApiError } from "@/lib/api";
import { formatCount } from "@/lib/studyPlan";
import StudyPlan from "./StudyPlan";
import StudyPlanForm from "./StudyPlanForm";

export default function StudyPlanView() {
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [generating, setGenerating] = useState(false);
  const messageRef = useRef("");
  const abortRef = useRef(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  async function generate(message) {
    if (abortRef.current) return;
    const controller = new AbortController();
    abortRef.current = controller;
    messageRef.current = message;
    setGenerating(true);
    setError(null);

    try {
      const data = await api.post(
        "/api/study-plans/generate",
        { message },
        { signal: controller.signal },
      );
      if (!data?.plan?.days?.length || !data.tasks?.length) {
        throw new ApiError(0, "The study plan came back empty. Please try again.");
      }
      setResult(data);
      toast.success(
        `Study plan created with ${formatCount(data.tasks.length, "task")}.`,
      );
    } catch (err) {
      if (err.name === "AbortError") return;
      setError(err);
      toast.error(err.message);
    } finally {
      abortRef.current = null;
      setGenerating(false);
    }
  }

  return (
    <>
      <StudyPlanForm generating={generating} onSubmit={generate} />

      {error && (
        <ErrorState
          title="Your study plan could not be created"
          error={error}
          onRetry={() => generate(messageRef.current)}
        />
      )}

      {generating && (
        <div className="space-y-4">
          <Skeleton className="h-40" />
          <Skeleton className="h-52" />
          <Skeleton className="h-52" />
        </div>
      )}

      {!generating && result && (
        <StudyPlan plan={result.plan} tasks={result.tasks} />
      )}

      {!generating && !result && !error && (
        <EmptyState
          icon={CalendarDays}
          accent="studyPlan"
          title="No study plan yet"
          description="Enter your goal and the time you have. You will get tasks for each day."
        />
      )}
    </>
  );
}
