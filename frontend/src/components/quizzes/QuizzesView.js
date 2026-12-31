"use client";

import { useState } from "react";
import DeleteDialog from "@/components/dashboard/DeleteDialog";
import EmptyState from "@/components/dashboard/EmptyState";
import ErrorState from "@/components/dashboard/ErrorState";
import DocumentFilter from "@/components/documents/DocumentFilter";
import NoDocuments from "@/components/documents/NoDocuments";
import { ClipboardList } from "@/components/icons";
import GenerateForm from "@/components/study/GenerateForm";
import Skeleton from "@/components/ui/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import QuizCard from "./QuizCard";

function getSuccessMessage({ quiz }) {
  const total = quiz.questions.length;
  return `Quiz created with ${total} ${total === 1 ? "question" : "questions"}.`;
}

export default function QuizzesView() {
  const documentsApi = useApiData("/api/documents");
  const quizzesApi = useApiData("/api/quizzes");
  const attemptsApi = useApiData("/api/quizzes/attempts");
  const [documentId, setDocumentId] = useState("");
  const [quizToDelete, setQuizToDelete] = useState(null);

  const documents = documentsApi.data?.documents;
  const quizzes = quizzesApi.data?.quizzes;
  const attempts = attemptsApi.data?.attempts;
  const error = documentsApi.error || quizzesApi.error || attemptsApi.error;

  function handleRetry() {
    documentsApi.reload();
    quizzesApi.reload();
    attemptsApi.reload();
  }

  function handleGenerated() {
    setDocumentId("");
    quizzesApi.reload();
  }

  function handleDeleted(id) {
    quizzesApi.setData((current) => ({
      quizzes: current.quizzes.filter((quiz) => quiz._id !== id),
    }));
  }

  if (error) {
    return (
      <ErrorState
        title="Your quizzes could not be loaded"
        error={error}
        onRetry={handleRetry}
      />
    );
  }

  if (!documents || !quizzes || !attempts) {
    return (
      <>
        <p role="status" className="sr-only">
          Loading your quizzes...
        </p>
        <Skeleton className="h-44" />
        <div className="grid gap-4 md:grid-cols-2">
          {[1, 2].map((item) => (
            <Skeleton key={item} className="h-40" />
          ))}
        </div>
      </>
    );
  }

  const documentIds = new Set(documents.map((item) => item._id));
  const visibleQuizzes = documentId
    ? quizzes.filter((quiz) => quiz.document === documentId)
    : quizzes;

  return (
    <>
      {documents.length > 0 ? (
        <GenerateForm
          title="Generate a quiz"
          hint="Questions are written only from the document you choose."
          busyHint="Reading your document and writing questions. This can take a moment."
          path="/api/quizzes/generate"
          counts={[5, 10, 15]}
          defaultCount={5}
          unit="questions"
          documents={documents}
          getSuccessMessage={getSuccessMessage}
          onGenerated={handleGenerated}
        />
      ) : (
        <NoDocuments description="Quizzes are written from your own PDFs, so you need at least one." />
      )}

      {(quizzes.length > 0 || documents.length > 0) && (
        <section aria-labelledby="quizzes-title" className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 id="quizzes-title" className="text-lg font-semibold text-ink">
              Your quizzes
              {visibleQuizzes.length > 0 && ` (${visibleQuizzes.length})`}
            </h2>
            {quizzes.length > 0 && (
              <DocumentFilter
                documents={documents}
                value={documentId}
                onChange={setDocumentId}
              />
            )}
          </div>

          {visibleQuizzes.length > 0 ? (
            <ul className="grid gap-4 md:grid-cols-2">
              {visibleQuizzes.map((quiz) => (
                <QuizCard
                  key={quiz._id}
                  quiz={quiz}
                  attempts={attempts.filter(
                    (attempt) => attempt.quiz?._id === quiz._id,
                  )}
                  documentDeleted={!documentIds.has(quiz.document)}
                  onDelete={() => setQuizToDelete(quiz)}
                />
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={ClipboardList}
              accent="quizzes"
              title={
                documentId ? "No quizzes for this document" : "No quizzes yet"
              }
              description="Choose a document above and generate your first quiz."
            />
          )}
        </section>
      )}

      <DeleteDialog
        open={quizToDelete !== null}
        path={`/api/quizzes/${quizToDelete?._id}`}
        title="Delete this quiz?"
        description={`"${quizToDelete?.title}" and all its scores will be permanently deleted. You can't undo this.`}
        successMessage="Quiz deleted."
        onClose={() => setQuizToDelete(null)}
        onDeleted={() => handleDeleted(quizToDelete._id)}
      />
    </>
  );
}
