import Link from "next/link";
import Card from "@/components/ui/Card";

export default function QuickActionCard({
  title,
  description,
  href,
  icon: Icon,
}) {
  return (
    <Card
      as={Link}
      href={href}
      className="flex items-start gap-4 p-5 transition-colors hover:border-blue-300 hover:bg-blue-50/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
    >
      <span className="rounded-lg bg-blue-50 p-2.5 text-blue-700">
        <Icon />
      </span>
      <span>
        <span className="block font-medium text-slate-900">{title}</span>
        <span className="mt-0.5 block text-sm text-slate-600">
          {description}
        </span>
      </span>
    </Card>
  );
}
