import Link from "next/link";
import { ClipboardList, Trash2 } from "@/components/icons";
import Button, { buttonStyles } from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { formatDate } from "@/lib/documents";

export default function QuizCard({
  quiz,
  attempts,
  documentDeleted,
  onDelete,
}) {
  const latest = attempts[0];
  const best = attempts.reduce(
    (top, attempt) => (top && top.score >= attempt.score ? top : attempt),
    null,
  );
  const total = quiz.questions.length;

  return (
    <Card
      as="li"
      className="flex flex-col gap-4 p-5 transition hover:shadow-md"
    >
      <div className="flex items-start gap-3">
        <span className="rounded-lg bg-quizzes-soft p-2.5 text-quizzes">
          <ClipboardList />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="font-medium wrap-anywhere text-ink">{quiz.title}</h3>
          <p className="mt-0.5 text-sm text-muted">
            {total} {total === 1 ? "question" : "questions"} ·{" "}
            {formatDate(quiz.createdAt)}
          </p>
          {documentDeleted && (
            <p className="mt-0.5 text-sm text-muted">Deleted document</p>
          )}
        </div>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Delete quiz: ${quiz.title}`}
          onClick={onDelete}
        >
          <Trash2 />
        </Button>
      </div>

      <div className="mt-auto flex items-end justify-between gap-4">
        {latest ? (
          <dl className="flex gap-6">
            <div>
              <dt className="text-xs text-muted">Latest</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                {latest.score}/{latest.total}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-muted">Best</dt>
              <dd className="mt-0.5 font-semibold text-ink">
                {best.score}/{best.total}
              </dd>
            </div>
          </dl>
        ) : (
          <p className="text-sm text-muted">Not taken yet</p>
        )}
        <Link
          href={`/quizzes/${quiz._id}`}
          aria-label={`${latest ? "Retake" : "Start"} quiz: ${quiz.title}`}
          className={buttonStyles({ variant: latest ? "secondary" : "primary" })}
        >
          {latest ? "Retake" : "Start"}
        </Link>
      </div>
    </Card>
  );
}
