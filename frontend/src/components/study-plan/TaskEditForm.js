"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import {
  joinDuration,
  MAX_TASK_TEXT_LENGTH,
  MAX_TASK_TITLE_LENGTH,
  splitDuration,
} from "@/lib/studyPlan";

export default function TaskEditForm({ task, saving, onSave, onCancel }) {
  const { text, minutes } = splitDuration(task.description);
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(text);
  const [dueDate, setDueDate] = useState(task.dueDate.slice(0, 10));

  function handleSubmit(event) {
    event.preventDefault();
    onSave({
      title: title.trim(),
      description: joinDuration(description, minutes),
      dueDate,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor={`title-${task._id}`} className="text-sm font-medium">
          Title
        </label>
        <Input
          id={`title-${task._id}`}
          className="mt-1.5"
          autoFocus
          required
          pattern=".*\S.*"
          title="Enter a title"
          maxLength={MAX_TASK_TITLE_LENGTH}
          disabled={saving}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
        />
      </div>
      <div>
        <label
          htmlFor={`description-${task._id}`}
          className="text-sm font-medium"
        >
          Description
        </label>
        <textarea
          id={`description-${task._id}`}
          rows={4}
          maxLength={MAX_TASK_TEXT_LENGTH}
          disabled={saving}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-slate-900 outline-none focus:border-blue-600 focus:ring-3 focus:ring-blue-100"
        />
      </div>
      <div className="sm:max-w-52">
        <label
          htmlFor={`due-date-${task._id}`}
          className="text-sm font-medium"
        >
          Due date
        </label>
        <Input
          id={`due-date-${task._id}`}
          type="date"
          className="mt-1.5"
          required
          max="9999-12-31"
          disabled={saving}
          value={dueDate}
          onChange={(event) => setDueDate(event.target.value)}
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={saving}>
          {saving ? "Saving..." : "Save changes"}
        </Button>
        <Button variant="secondary" onClick={onCancel} disabled={saving}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
