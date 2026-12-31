import { z } from "zod";

export const MAX_PLAN_DAYS = 30;
const MAX_TASKS = 90;

export const generateStudyPlanSchema = z.object({
  message: z
    .string("Message is required")
    .trim()
    .min(1, "Message is required")
    .max(1000, "Message must be at most 1000 characters"),
});

export const updateStudyTaskSchema = z
  .object({
    title: z
      .string("Title must be text")
      .trim()
      .min(1, "Title is required")
      .max(120, "Title must be at most 120 characters")
      .optional(),
    description: z
      .string("Description must be text")
      .trim()
      .max(1100, "Description must be at most 1100 characters")
      .optional(),
    dueDate: z.iso
      .date("Due date must be a valid date, as YYYY-MM-DD")
      .transform((date) => toDueDate(date))
      .optional(),
    status: z
      .enum(["pending", "completed"], "Status must be pending or completed")
      .optional(),
  })
  .refine(
    (changes) => Object.keys(changes).length > 0,
    "Send a title, description, dueDate or status to change",
  );

export const getTodayInIndia = () =>
  new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

export const toDueDate = (date) => new Date(`${date}T00:00:00.000Z`);


export const addDays = (date, days) => {
  const result = toDueDate(date);
  result.setUTCDate(result.getUTCDate() + days);
  return result.toISOString().slice(0, 10);
};

const text = (max) => z.string().trim().min(1).max(max);

export const searchDocumentsSchema = z.object({
  topics: z
    .array(text(100))
    .min(1)
    .max(4)
    .describe(
      "Specific topics of the learning goal, one per search. Always name the technology, like 'React hooks' and not 'hooks'",
    ),
});

export const studyTasksSchema = (startDate) =>
  z
    .object({
      goal: text(200).describe("The learning goal in a few words"),
      durationDays: z.int().min(1).max(MAX_PLAN_DAYS),
      hoursPerDay: z.number().positive().max(16),
      summary: text(1500).describe(
        "Two to four sentences for the user explaining how the plan fits their goal, and which parts use passages from their documents and which are general recommendations",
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
