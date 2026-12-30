import Link from "next/link";
import Card from "@/components/ui/Card";
import { accents } from "./accents";

export default function QuickActionCard({
  title,
  description,
  href,
  icon: Icon,
  accent,
}) {
  return (
    <Card
      as={Link}
      href={href}
      className="flex items-start gap-4 p-5 transition hover:border-blue-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span className={`rounded-lg p-2.5 ${accents[accent]}`}>
        <Icon />
      </span>
      <span>
        <span className="block font-medium text-ink">{title}</span>
        <span className="mt-0.5 block text-sm text-muted">
          {description}
        </span>
      </span>
    </Card>
  );
}
