import Card from "@/components/ui/Card";
import { formatPlanDate } from "@/lib/studyPlan";
import TaskItem from "./TaskItem";

export default function PlanDay({ date, tasks, onUpdated, onDelete }) {
  return (
    <Card as="li" className="overflow-hidden">
      <div className="border-b border-line px-5 py-3">
        <h3 className="inline-block rounded-md bg-study-plan-soft px-2.5 py-1 text-sm font-semibold text-study-plan">
          <time dateTime={date}>{formatPlanDate(date, "full")}</time>
        </h3>
      </div>
      <ul className="divide-y divide-line">
        {tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            onUpdated={onUpdated}
            onDelete={() => onDelete(task)}
          />
        ))}
      </ul>
    </Card>
  );
}
