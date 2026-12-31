"use client";

import { useEffect, useRef } from "react";
import { Info } from "@/components/icons";
import Card from "@/components/ui/Card";
import { formatCount, formatPlanDate } from "@/lib/studyPlan";

export default function StudyPlan({ plan, taskCount }) {
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current.focus();
  }, []);

  return (
    <Card as="section" aria-labelledby="plan-title" className="p-5">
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
          {formatCount(taskCount, "task")} added to your study tasks below, which
          stay saved. This summary is only shown right after a plan is generated.
        </span>
      </p>
    </Card>
  );
}
