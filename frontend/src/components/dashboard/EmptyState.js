import Card from "@/components/ui/Card";
import { accents } from "./accents";

export default function EmptyState({
  title,
  description,
  icon: Icon,
  accent = "neutral",
  className = "",
  children,
}) {
  return (
    <Card
      className={`flex flex-col items-center justify-center px-6 py-10 text-center ${className}`}
    >
      <span className={`rounded-2xl p-4 ${accents[accent]}`}>
        <Icon className="size-6" />
      </span>
      <p className="mt-4 font-medium text-ink">{title}</p>
      <p className="mt-1 max-w-sm text-sm text-pretty text-muted">
        {description}
      </p>
      {children}
    </Card>
  );
}
