"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import BackLink from "@/components/dashboard/BackLink";
import EmptyState from "@/components/dashboard/EmptyState";
import ErrorState from "@/components/dashboard/ErrorState";
import PageHeading from "@/components/dashboard/PageHeading";
import { ClipboardList } from "@/components/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import Skeleton from "@/components/ui/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import { api } from "@/lib/api";
import PastScores from "./PastScores";
import QuizQuestion from "./QuizQuestion";
import QuizResults from "./QuizResults";

export default function QuizView({ id }) {
  const quizPath = `/api/quizzes/${encodeURIComponent(id)}`;
  const { data, error, reload } = useApiData(quizPath);
  const attemptsApi = useApiData("/api/quizzes/attempts");
  const [selected, setSelected] = useState({});
  const [result, setResult] = useState(null);
  const [confirming, setConfirming] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const quiz = data?.quiz;
  const total = quiz?.questions.length ?? 0;
  const answered = Object.keys(selected).length;
  const skipped = total - answered;
  const attempts =
    attemptsApi.data?.attempts.filter((attempt) => attempt.quiz?._id === id) ??
    [];

  async function submitAnswers() {
    if (submitting) return;
    setSubmitting(true);

    try {
      const answers = quiz.questions.map((question) => ({
        question: question._id,
        selectedIndex: selected[question._id] ?? null,
      }));
      setResult(await api.post(`${quizPath}/attempts`, { answers }));
      setConfirming(false);
      attemptsApi.reload();
    } catch (err) {
      setConfirming(false);
      toast.error(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (skipped > 0) setConfirming(true);
    else submitAnswers();
  }

  function handleRetake() {
    setSelected({});
    setResult(null);
    window.scrollTo(0, 0);
  }

  function renderQuestions() {
    return (
      <form onSubmit={handleSubmit}>
        <fieldset disabled={submitting} className="min-w-0 space-y-4">
          <legend className="sr-only">Quiz questions</legend>
          <ol className="space-y-4">
            {quiz.questions.map((question, index) => (
              <QuizQuestion
                key={question._id}
                number={index + 1}
                question={question}
                selectedIndex={selected[question._id]}
                onSelect={(option) =>
                  setSelected((current) => ({
                    ...current,
                    [question._id]: option,
                  }))
                }
              />
            ))}
          </ol>
          <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <p role="status" className="text-sm text-muted">
              {answered} of {total} answered
              {answered === 0 && ". Answer at least one question to submit."}
            </p>
            <Button type="submit" disabled={answered === 0}>
              {submitting ? "Submitting..." : "Submit answers"}
            </Button>
          </Card>
        </fieldset>
      </form>
    );
  }

  function renderContent() {
    if (error?.status === 404 || error?.status === 400) {
      return (
        <EmptyState
          icon={ClipboardList}
          accent="quizzes"
          title="Quiz not found"
          description="It may have been deleted, or the link is incorrect."
        />
      );
    }

    if (error) {
      return (
        <ErrorState
          title="This quiz could not be loaded"
          error={error}
          onRetry={reload}
        />
      );
    }

    if (!quiz) {
      return (
        <>
          <p role="status" className="sr-only">
            Loading quiz...
          </p>
          <Skeleton className="h-9 w-64 max-w-full" />
          <Skeleton className="h-72" />
          <Skeleton className="h-72" />
        </>
      );
    }

    return (
      <>
        <PageHeading
          title={quiz.title}
          description={
            result
              ? "Review your answers below."
              : "Choose one answer for each question."
          }
        />
        {result ? (
          <QuizResults
            attempt={result.attempt}
            questions={result.questions}
            onRetake={handleRetake}
          />
        ) : (
          renderQuestions()
        )}
        {attempts.length > 0 && <PastScores attempts={attempts} />}
        {attemptsApi.error && (
          <p role="alert" className="text-sm text-muted">
            Your past scores could not be loaded.
          </p>
        )}
      </>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <ConfirmDialog
        open={confirming}
        title="Submit with unanswered questions?"
        description={`You skipped ${skipped} ${skipped === 1 ? "question" : "questions"}. Skipped questions count as wrong.`}
        confirmLabel="Submit anyway"
        confirmVariant="primary"
        busyLabel="Submitting..."
        busy={submitting}
        onConfirm={submitAnswers}
        onClose={() => setConfirming(false)}
      />

      <BackLink href="/quizzes">Back to quizzes</BackLink>

      {renderContent()}
    </div>
  );
}
