import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";
import { accents } from "./accents";

const messages = {
  error: "Could not be loaded",
  unavailable: "Not available yet",
};

export default function OverviewCard({
  label,
  value,
  status,
  icon: Icon,
  accent,
}) {
  return (
    <Card className="overflow-hidden">
      <div
        className={`flex items-center justify-between gap-2 px-5 py-3.5 ${accents[accent]}`}
      >
        <h3 className="text-sm font-medium text-ink">{label}</h3>
        <Icon />
      </div>
      <div className="px-5 py-4">
        {status === "loading" ? (
          <>
            <span className="sr-only">Loading...</span>
            <Skeleton className="h-9 w-16" />
          </>
        ) : (
          <p className="text-3xl font-semibold text-ink">
            {status === "ready" ? value : <span aria-hidden="true">–</span>}
          </p>
        )}
        {messages[status] && (
          <p className="mt-1 text-sm text-muted">{messages[status]}</p>
        )}
      </div>
    </Card>
  );
}
