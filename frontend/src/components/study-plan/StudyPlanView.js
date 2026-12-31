"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";
import EmptyState from "@/components/dashboard/EmptyState";
import ErrorState from "@/components/dashboard/ErrorState";
import { CalendarDays } from "@/components/icons";
import Skeleton from "@/components/ui/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import { api, ApiError } from "@/lib/api";
import { formatCount } from "@/lib/studyPlan";
import SavedTasks from "./SavedTasks";
import StudyPlan from "./StudyPlan";
import StudyPlanForm from "./StudyPlanForm";

export default function StudyPlanView() {
  const tasksApi = useApiData("/api/study-plans/tasks");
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
      tasksApi.reload();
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

  function handleUpdated(updated) {
    tasksApi.setData((current) => ({
      tasks: current.tasks.map((task) =>
        task._id === updated._id ? updated : task,
      ),
    }));
  }

  function handleDeleted(id) {
    tasksApi.setData((current) => ({
      tasks: current.tasks.filter((task) => task._id !== id),
    }));
  }

  const tasks = tasksApi.data?.tasks;
  const loading = !tasks && !tasksApi.error;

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
        </div>
      )}

      {!generating && result && (
        <StudyPlan plan={result.plan} taskCount={result.tasks.length} />
      )}

      {tasksApi.error && (
        <ErrorState
          title="Your study tasks could not be loaded"
          error={tasksApi.error}
          onRetry={tasksApi.reload}
        />
      )}

      {loading && (
        <div className="space-y-4">
          <p role="status" className="sr-only">
            Loading your study tasks...
          </p>
          <Skeleton className="h-52" />
          <Skeleton className="h-52" />
        </div>
      )}

      {!tasksApi.error && tasks?.length > 0 && (
        <SavedTasks
          tasks={tasks}
          onUpdated={handleUpdated}
          onDeleted={handleDeleted}
        />
      )}

      {!generating && !error && !tasksApi.error && tasks?.length === 0 && (
        <EmptyState
          icon={CalendarDays}
          accent="studyPlan"
          title="No study tasks yet"
          description="Enter your goal and the time you have. You will get tasks for each day, and they stay saved here."
        />
      )}
    </>
  );
}
