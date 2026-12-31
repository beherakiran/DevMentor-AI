import { Clock } from "@/components/icons";
import Card from "@/components/ui/Card";
import { formatMinutes, formatPlanDate, splitDuration } from "@/lib/studyPlan";

function PlanTask({ task }) {
  const { text, minutes } = splitDuration(task.description);

  return (
    <li className="px-5 py-4">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-1">
        <h4 className="min-w-0 font-medium wrap-anywhere text-ink">
          {task.title}
        </h4>
        {minutes !== null && (
          <p className="flex shrink-0 items-center gap-1.5 text-sm text-muted">
            <Clock className="size-4" />
            <span className="sr-only">Duration:</span>
            {formatMinutes(minutes)}
          </p>
        )}
      </div>
      <p className="mt-1 text-sm leading-6 wrap-anywhere text-muted">{text}</p>
    </li>
  );
}

export default function PlanDay({ day, date, tasks }) {
  return (
    <Card as="li" className="overflow-hidden">
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-3">
        <h3 className="rounded-md bg-study-plan-soft px-2.5 py-1 text-sm font-semibold text-study-plan">
          Day {day}
        </h3>
        <time dateTime={date} className="text-sm font-medium text-ink">
          {formatPlanDate(date, "full")}
        </time>
      </div>
      {tasks.length > 0 ? (
        <ul className="divide-y divide-line">
          {tasks.map((task) => (
            <PlanTask key={task._id} task={task} />
          ))}
        </ul>
      ) : (
        <p className="px-5 py-4 text-sm text-muted">No tasks for this day.</p>
      )}
    </Card>
  );
}
