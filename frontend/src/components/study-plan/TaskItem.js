"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import {
  CircleCheck,
  Clock,
  Pencil,
  RotateCcw,
  Trash2,
} from "@/components/icons";
import Button from "@/components/ui/Button";
import { api } from "@/lib/api";
import { formatMinutes, splitDuration } from "@/lib/studyPlan";
import TaskEditForm from "./TaskEditForm";

const badges = {
  pending: { label: "Pending", styles: "bg-study-plan-soft text-study-plan" },
  completed: {
    label: "Completed",
    styles: "bg-flashcards-soft text-flashcards",
  },
};

export default function TaskItem({ task, onUpdated, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const { text, minutes } = splitDuration(task.description);
  const completed = task.status === "completed";
  const badge = badges[task.status];

  async function save(changes, successMessage) {
    setSaving(true);

    try {
      const data = await api.patch(
        `/api/study-plans/tasks/${task._id}`,
        changes,
      );
      setEditing(false);
      onUpdated(data.task);
      toast.success(successMessage);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setSaving(false);
    }
  }

  function handleToggle() {
    if (completed) save({ status: "pending" }, "Task marked as pending.");
    else save({ status: "completed" }, "Task marked as completed.");
  }

  if (editing) {
    return (
      <li className="px-5 py-4">
        <TaskEditForm
          task={task}
          saving={saving}
          onSave={(changes) => save(changes, "Task updated.")}
          onCancel={() => setEditing(false)}
        />
      </li>
    );
  }

  return (
    <li className="px-5 py-4">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <h4
          className={`min-w-0 font-medium wrap-anywhere ${
            completed ? "text-muted line-through" : "text-ink"
          }`}
        >
          {task.title}
        </h4>
        <div className="flex shrink-0 items-center gap-3">
          {minutes !== null && (
            <p className="flex items-center gap-1.5 text-sm text-muted">
              <Clock className="size-4" />
              <span className="sr-only">Duration:</span>
              {formatMinutes(minutes)}
            </p>
          )}
          <span
            className={`rounded-md px-2 py-0.5 text-xs font-semibold ${badge.styles}`}
          >
            {badge.label}
          </span>
        </div>
      </div>
      {text && (
        <p className="mt-1 text-sm leading-6 wrap-anywhere whitespace-pre-line text-muted">
          {text}
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <Button
          variant="secondary"
          className="gap-2"
          aria-label={`Mark as ${completed ? "pending" : "completed"}: ${task.title}`}
          disabled={saving}
          onClick={handleToggle}
        >
          {completed ? (
            <RotateCcw className="size-4" />
          ) : (
            <CircleCheck className="size-4" />
          )}
          {completed ? "Mark as pending" : "Mark as completed"}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Edit task: ${task.title}`}
          disabled={saving}
          onClick={() => setEditing(true)}
        >
          <Pencil className="size-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Delete task: ${task.title}`}
          disabled={saving}
          onClick={onDelete}
        >
          <Trash2 className="size-5" />
        </Button>
      </div>
    </li>
  );
}
