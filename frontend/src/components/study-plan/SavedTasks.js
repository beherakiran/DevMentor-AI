"use client";

import { useState } from "react";
import DeleteDialog from "@/components/dashboard/DeleteDialog";
import EmptyState from "@/components/dashboard/EmptyState";
import { CalendarDays } from "@/components/icons";
import { groupByDate } from "@/lib/studyPlan";
import PlanDay from "./PlanDay";

const filters = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

const emptyMessages = {
  pending: {
    title: "No pending tasks",
    description: "You have completed every saved task.",
  },
  completed: {
    title: "No completed tasks yet",
    description: "Tasks you mark as completed are collected here.",
  },
};

export default function SavedTasks({ tasks, onUpdated, onDeleted }) {
  const [status, setStatus] = useState("all");
  const [taskToDelete, setTaskToDelete] = useState(null);

  const completed = tasks.filter((task) => task.status === "completed").length;
  const counts = {
    all: tasks.length,
    pending: tasks.length - completed,
    completed,
  };
  const visibleTasks =
    status === "all" ? tasks : tasks.filter((task) => task.status === status);

  return (
    <section aria-labelledby="tasks-title" className="space-y-4">
      <h2 id="tasks-title" className="text-lg font-semibold text-ink">
        Your study tasks
      </h2>

      <div
        role="group"
        aria-label="Filter by status"
        className="flex flex-wrap gap-2"
      >
        {filters.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={status === value}
            onClick={() => setStatus(value)}
            className={`cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              status === value
                ? "border-study-plan bg-study-plan-soft text-study-plan"
                : "border-line bg-white text-muted hover:border-slate-300 hover:text-ink"
            }`}
          >
            {label} ({counts[value]})
          </button>
        ))}
      </div>

      {visibleTasks.length > 0 ? (
        <ol className="space-y-4">
          {groupByDate(visibleTasks).map((group) => (
            <PlanDay
              key={group.date}
              date={group.date}
              tasks={group.tasks}
              onUpdated={onUpdated}
              onDelete={setTaskToDelete}
            />
          ))}
        </ol>
      ) : (
        <EmptyState
          icon={CalendarDays}
          accent="studyPlan"
          title={emptyMessages[status]?.title}
          description={emptyMessages[status]?.description}
        />
      )}

      <DeleteDialog
        open={taskToDelete !== null}
        path={`/api/study-plans/tasks/${taskToDelete?._id}`}
        title="Delete this task?"
        description={`"${taskToDelete?.title}" will be permanently deleted. You can't undo this.`}
        successMessage="Task deleted."
        onClose={() => setTaskToDelete(null)}
        onDeleted={() => onDeleted(taskToDelete._id)}
      />
    </section>
  );
}
