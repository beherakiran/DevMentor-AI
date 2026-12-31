import Card from "@/components/ui/Card";

function formatDateTime(value) {
  return new Date(value).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export default function PastScores({ attempts }) {
  return (
    <section aria-labelledby="scores-title">
      <h2 id="scores-title" className="mb-4 text-lg font-semibold text-ink">
        Past scores
      </h2>
      <Card as="ul" className="divide-y divide-line">
        {attempts.map((attempt) => (
          <li
            key={attempt._id}
            className="flex items-center justify-between gap-4 px-5 py-3"
          >
            <span className="text-sm text-muted">
              {formatDateTime(attempt.createdAt)}
            </span>
            <span className="font-semibold text-ink">
              {attempt.score}/{attempt.total}
            </span>
          </li>
        ))}
      </Card>
    </section>
  );
}
