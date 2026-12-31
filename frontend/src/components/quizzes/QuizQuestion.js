import Card from "@/components/ui/Card";

export default function QuizQuestion({
  number,
  question,
  selectedIndex,
  onSelect,
}) {
  return (
    <Card as="li" className="p-5">
      <fieldset className="min-w-0">
        <legend className="font-medium wrap-anywhere whitespace-pre-line text-ink">
          {number}. {question.question}
        </legend>
        <div className="mt-4 space-y-2">
          {question.options.map((option, index) => (
            <label
              key={index}
              className="flex cursor-pointer items-start gap-3 rounded-lg border border-line px-4 py-3 text-ink transition-colors hover:border-blue-300 has-checked:border-primary has-checked:bg-blue-50 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary"
            >
              <input
                type="radio"
                name={question._id}
                checked={selectedIndex === index}
                onChange={() => onSelect(index)}
                className="mt-1 size-4 shrink-0 accent-primary outline-none"
              />
              <span className="min-w-0 wrap-anywhere whitespace-pre-line">
                {option}
              </span>
            </label>
          ))}
        </div>
      </fieldset>
    </Card>
  );
}
