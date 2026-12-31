"use client";

import { useState } from "react";
import DeleteDialog from "@/components/dashboard/DeleteDialog";
import EmptyState from "@/components/dashboard/EmptyState";
import ErrorState from "@/components/dashboard/ErrorState";
import NoDocuments from "@/components/documents/NoDocuments";
import { Layers } from "@/components/icons";
import GenerateForm from "@/components/study/GenerateForm";
import Skeleton from "@/components/ui/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import FlashcardFilters from "./FlashcardFilters";
import FlashcardItem from "./FlashcardItem";

const emptyMessages = {
  all: {
    title: "No flashcards here yet",
    description: "Choose a document above and generate your first set.",
  },
  new: {
    title: "No new flashcards",
    description: "You have reviewed every card here. Generate more to keep going.",
  },
  known: {
    title: "No known flashcards yet",
    description: "Mark a card as Known once you can answer it.",
  },
  unknown: {
    title: "No unknown flashcards",
    description: "Cards you mark as Unknown are collected here for practice.",
  },
};

function getSuccessMessage({ flashcards }) {
  const total = flashcards.length;
  return `${total} ${total === 1 ? "flashcard" : "flashcards"} created.`;
}

export default function FlashcardsView() {
  const documentsApi = useApiData("/api/documents");
  const cardsApi = useApiData("/api/flashcards");
  const [documentId, setDocumentId] = useState("");
  const [status, setStatus] = useState("all");
  const [cardToDelete, setCardToDelete] = useState(null);

  const documents = documentsApi.data?.documents;
  const cards = cardsApi.data?.flashcards;
  const error = documentsApi.error || cardsApi.error;

  function handleRetry() {
    documentsApi.reload();
    cardsApi.reload();
  }

  function handleGenerated() {
    setDocumentId("");
    setStatus("all");
    cardsApi.reload();
  }

  function handleUpdated(updated) {
    cardsApi.setData((current) => ({
      flashcards: current.flashcards.map((card) =>
        card._id === updated._id ? updated : card,
      ),
    }));
  }

  function handleDeleted(id) {
    cardsApi.setData((current) => ({
      flashcards: current.flashcards.filter((card) => card._id !== id),
    }));
  }

  if (error) {
    return (
      <ErrorState
        title="Your flashcards could not be loaded"
        error={error}
        onRetry={handleRetry}
      />
    );
  }

  if (!documents || !cards) {
    return (
      <>
        <p role="status" className="sr-only">
          Loading your flashcards...
        </p>
        <Skeleton className="h-44" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {[1, 2, 3].map((item) => (
            <Skeleton key={item} className="h-80" />
          ))}
        </div>
      </>
    );
  }

  const titles = new Map(documents.map((item) => [item._id, item.title]));
  const documentCards = documentId
    ? cards.filter((card) => card.document === documentId)
    : cards;
  const counts = { all: documentCards.length, new: 0, known: 0, unknown: 0 };
  for (const card of documentCards) counts[card.status] += 1;

  const visibleCards =
    status === "all"
      ? documentCards
      : documentCards.filter((card) => card.status === status);
  const empty = emptyMessages[counts.all === 0 ? "all" : status];

  return (
    <>
      {documents.length > 0 ? (
        <GenerateForm
          title="Generate flashcards"
          hint="Cards are written only from the document you choose."
          busyHint="Reading your document and writing flashcards. This can take a moment."
          path="/api/flashcards/generate"
          counts={[5, 10, 15, 20]}
          defaultCount={10}
          unit="cards"
          documents={documents}
          getSuccessMessage={getSuccessMessage}
          onGenerated={handleGenerated}
        />
      ) : (
        <NoDocuments description="Flashcards are written from your own PDFs, so you need at least one." />
      )}

      {(cards.length > 0 || documents.length > 0) && (
        <section aria-labelledby="cards-title" className="space-y-4">
          <h2 id="cards-title" className="text-lg font-semibold text-ink">
            Your flashcards
          </h2>

          {cards.length > 0 && (
            <FlashcardFilters
              documents={documents}
              documentId={documentId}
              onDocumentChange={setDocumentId}
              status={status}
              onStatusChange={setStatus}
              counts={counts}
            />
          )}

          {visibleCards.length > 0 ? (
            <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {visibleCards.map((card) => (
                <FlashcardItem
                  key={card._id}
                  card={card}
                  documentTitle={titles.get(card.document) ?? "Deleted document"}
                  onUpdated={handleUpdated}
                  onDelete={() => setCardToDelete(card)}
                />
              ))}
            </ul>
          ) : (
            <EmptyState
              icon={Layers}
              accent="flashcards"
              title={empty.title}
              description={empty.description}
            />
          )}
        </section>
      )}

      <DeleteDialog
        open={cardToDelete !== null}
        path={`/api/flashcards/${cardToDelete?._id}`}
        title="Delete this flashcard?"
        description={`"${cardToDelete?.question}" will be permanently deleted. You can't undo this.`}
        successMessage="Flashcard deleted."
        onClose={() => setCardToDelete(null)}
        onDeleted={() => handleDeleted(cardToDelete._id)}
      />
    </>
  );
}
