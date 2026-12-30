import Card from "@/components/ui/Card";
import { accents } from "./accents";

export default function OverviewCard({ label, value, icon: Icon, accent }) {
  const hasValue = value !== undefined;

  return (
    <Card className="overflow-hidden">
      <div
        className={`flex items-center justify-between gap-2 px-5 py-3.5 ${accents[accent]}`}
      >
        <h3 className="text-sm font-medium text-ink">{label}</h3>
        <Icon />
      </div>
      <div className="px-5 py-4">
        <p className="text-3xl font-semibold text-ink">
          {hasValue ? value : <span aria-hidden="true">–</span>}
        </p>
        {!hasValue && (
          <p className="mt-1 text-sm text-muted">Not available yet</p>
        )}
      </div>
    </Card>
  );
}
