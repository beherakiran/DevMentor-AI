export const MAX_GOAL_LENGTH = 300;
export const MAX_DAYS = 30;
export const MIN_HOURS = 0.5;
export const MAX_HOURS = 16;
export const MAX_TASK_TITLE_LENGTH = 120;
export const MAX_TASK_TEXT_LENGTH = 1000;

const DURATION_SUFFIX = /\s*\(Duration: (\d+) minutes\)$/;

export function validatePlanInput({ goal, days, hours }) {
  const errors = {};
  const dayCount = Number(days);
  const hourCount = Number(hours);

  if (!goal.trim()) {
    errors.goal = "Enter what you want to learn.";
  }
  if (!Number.isInteger(dayCount) || dayCount < 1 || dayCount > MAX_DAYS) {
    errors.days = `Enter a whole number from 1 to ${MAX_DAYS}.`;
  }
  if (!(hourCount >= MIN_HOURS && hourCount <= MAX_HOURS)) {
    errors.hours = `Enter a number from ${MIN_HOURS} to ${MAX_HOURS}.`;
  }

  return errors;
}

export function buildPlanMessage({ goal, days, hours }) {
  return `Create a ${Number(days)}-day study plan. My learning goal is: ${goal.trim()}. I can study ${formatCount(Number(hours), "hour")} daily.`;
}

export function splitDuration(description) {
  const match = description.match(DURATION_SUFFIX);
  if (!match) return { text: description, minutes: null };
  return { text: description.slice(0, match.index), minutes: Number(match[1]) };
}

export function joinDuration(text, minutes) {
  if (minutes === null) return text.trim();
  return `${text.trim()} (Duration: ${minutes} minutes)`.trim();
}

export function groupByDate(tasks) {
  const groups = new Map();
  for (const task of tasks) {
    const date = task.dueDate.slice(0, 10);
    groups.set(date, [...(groups.get(date) ?? []), task]);
  }
  return [...groups]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, items]) => ({ date, tasks: items }));
}

export function formatMinutes(minutes) {
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  return [hours > 0 && `${hours} hr`, rest > 0 && `${rest} min`]
    .filter(Boolean)
    .join(" ");
}

export function formatPlanDate(date, dateStyle) {
  return new Date(date).toLocaleDateString(undefined, {
    dateStyle,
    timeZone: "UTC",
  });
}

export function formatCount(count, unit) {
  return `${count} ${count === 1 ? unit : `${unit}s`}`;
}
