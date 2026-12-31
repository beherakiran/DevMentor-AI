"use client";

import { useEffect, useRef } from "react";
import { Info } from "@/components/icons";
import Card from "@/components/ui/Card";
import { formatCount, formatPlanDate } from "@/lib/studyPlan";
import PlanDay from "./PlanDay";

export default function StudyPlan({ plan, tasks }) {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current.focus();
  }, []);

  return (
    <section aria-labelledby="plan-title" className="space-y-4">
      <Card className="p-5">
        <h2
          ref={headingRef}
          id="plan-title"
          tabIndex={-1}
          className="scroll-mt-24 text-xl font-semibold wrap-anywhere text-ink outline-none"
        >
          {plan.goal}
        </h2>
        <p className="mt-1 text-sm text-muted">
          {formatPlanDate(plan.startDate, "medium")} to{" "}
          {formatPlanDate(plan.endDate, "medium")} ·{" "}
          {formatCount(plan.durationDays, "day")} ·{" "}
          {formatCount(plan.hoursPerDay, "hour")} per day
        </p>
        <p className="mt-3 leading-7 wrap-anywhere text-ink">{plan.summary}</p>
        <p className="mt-4 flex gap-2.5 rounded-lg bg-canvas px-4 py-3 text-sm text-ink">
          <Info className="mt-0.5 size-4 shrink-0 text-primary" />
          <span>
            {formatCount(tasks.length, "task")} saved to your account. A plan is
            only shown here right after it is generated, so it will no longer be
            visible once you leave or refresh this page.
          </span>
        </p>
      </Card>

      <ol className="space-y-4">
        {plan.days.map(({ day, date }) => (
          <PlanDay
            key={date}
            day={day}
            date={date}
            tasks={tasks.filter((task) => task.dueDate.startsWith(date))}
          />
        ))}
      </ol>
    </section>
  );
}
