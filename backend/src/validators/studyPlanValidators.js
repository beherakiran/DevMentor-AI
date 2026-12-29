import { z } from "zod";

export const MAX_PLAN_DAYS = 30;
const MAX_TASKS = 90;

// What the user sends to the API
export const generateStudyPlanSchema = z.object({
  message: z
    .string("Message is required")
    .trim()
    .min(1, "Message is required")
    .max(1000, "Message must be at most 1000 characters"),
});

// Today's calendar date in India as YYYY-MM-DD, wherever the server runs
export const getTodayInIndia = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

// MongoDB stores dates in UTC. Midnight UTC is 5:30 am in India, so the date is
// the same in both. Midnight in India would be stored as the previous day.
export const toDueDate = (date) => new Date(`${date}T00:00:00.000Z`);

// "2026-01-31" + 1 day = "2026-02-01"
export const addDays = (date, days) => {
  const result = toDueDate(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
};

const text = (max) => z.string().trim().min(1).max(max);

// What the AI sends to the createStudyTasks tool. If this check fails, nothing
// is saved: the AI SDK sends the error back to Gemini so it can try again.
export const studyTasksSchema = (startDate) =>
  z
    .object({
      goal: text(200).describe("The learning goal in a few words"),
      durationDays: z.int().min(1).max(MAX_PLAN_DAYS),
      hoursPerDay: z.number().positive().max(16),
      summary: text(1500).describe(
        "Two to four sentences for the user explaining how the plan fits their goal and progress",
      ),
      tasks: z
        .array(
          z.object({
            title: text(120),
            description: text(1000).describe("What to do, without the duration"),
            durationMinutes: z
              .int()
              .positive()
              .describe("Realistic time for this task in minutes"),
            dueDate: z.iso.date().describe("The day of the task, as YYYY-MM-DD"),
          }),
        )
        .min(1)
        .max(MAX_TASKS),
    })
    .superRefine(({ durationDays, hoursPerDay, tasks }, ctx) => {
      const planDates = Array.from({ length: durationDays }, (_, i) =>
        addDays(startDate, i),
      );
      const taskDates = tasks.map((task) => task.dueDate);

      const outside = taskDates.filter((date) => !planDates.includes(date));
      const empty = planDates.filter((date) => !taskDates.includes(date));

      if (outside.length > 0) {
        ctx.addIssue({
          code: "custom",
          message: `These due dates are outside the plan: ${outside.join(", ")}`,
        });
      }
      if (empty.length > 0) {
        ctx.addIssue({
          code: "custom",
          message: `These days have no task: ${empty.join(", ")}`,
        });
      }

      const maxMinutes = Math.round(hoursPerDay * 60);
      for (const date of planDates) {
        const minutes = tasks
          .filter((task) => task.dueDate === date)
          .reduce((total, task) => total + task.durationMinutes, 0);

        if (minutes > maxMinutes) {
          ctx.addIssue({
            code: "custom",
            message: `The tasks on ${date} take ${minutes} minutes, but only ${maxMinutes} are available`,
          });
        }
      }
    });
