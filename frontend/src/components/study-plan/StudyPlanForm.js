"use client";

import { useState } from "react";
import { LoaderCircle, Sparkles } from "@/components/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import {
  buildPlanMessage,
  MAX_DAYS,
  MAX_GOAL_LENGTH,
  MAX_HOURS,
  MIN_HOURS,
  validatePlanInput,
} from "@/lib/studyPlan";

const fields = [
  {
    name: "goal",
    label: "Learning goal",
    inputProps: {
      maxLength: MAX_GOAL_LENGTH,
      placeholder: "For example, prepare for a React interview",
    },
  },
  {
    name: "days",
    label: "Number of days",
    inputProps: { type: "number", min: 1, max: MAX_DAYS },
  },
  {
    name: "hours",
    label: "Hours per day",
    inputProps: {
      type: "number",
      min: MIN_HOURS,
      max: MAX_HOURS,
      step: 0.5,
    },
  },
];

export default function StudyPlanForm({ generating, onSubmit }) {
  const [values, setValues] = useState({ goal: "", days: "7", hours: "1" });
  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    const found = validatePlanInput(values);
    setErrors(found);

    const invalid = fields.find(({ name }) => found[name]);
    if (invalid) {
      event.currentTarget.elements[invalid.name].focus();
      return;
    }
    onSubmit(buildPlanMessage(values));
  }

  return (
    <Card className="p-5">
      <h2 className="text-lg font-semibold text-ink">Create a study plan</h2>
      <p role="status" className="mt-0.5 text-sm text-muted">
        {generating
          ? "Checking your progress and planning your days. This can take up to a minute or two."
          : "Plans can use your progress and matching passages from your documents. Other topics are general recommendations."}
      </p>

      <form
        noValidate
        onSubmit={handleSubmit}
        className="mt-5 grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-[3fr_1fr_1fr_auto]"
      >
        {fields.map(({ name, label, inputProps }) => (
          <div
            key={name}
            className={name === "goal" ? "sm:col-span-2 lg:col-span-1" : ""}
          >
            <label htmlFor={`plan-${name}`} className="text-sm font-medium">
              {label}
            </label>
            <Input
              id={`plan-${name}`}
              name={name}
              className="mt-1.5 h-11"
              required
              disabled={generating}
              value={values[name]}
              onChange={handleChange}
              aria-invalid={Boolean(errors[name])}
              aria-describedby={errors[name] ? `plan-${name}-error` : undefined}
              {...inputProps}
            />
            {errors[name] && (
              <p
                id={`plan-${name}-error`}
                className="mt-1.5 text-sm text-red-700"
              >
                {errors[name]}
              </p>
            )}
          </div>
        ))}

        <Button
          type="submit"
          className="h-11 gap-2 sm:col-span-2 lg:col-span-1 lg:mt-7.5"
          disabled={generating}
        >
          {generating ? (
            <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {generating ? "Generating..." : "Generate"}
        </Button>
      </form>
    </Card>
  );
}
