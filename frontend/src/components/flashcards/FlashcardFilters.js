import DocumentFilter from "@/components/documents/DocumentFilter";

const statuses = [
  { value: "all", label: "All" },
  { value: "new", label: "New" },
  { value: "known", label: "Known" },
  { value: "unknown", label: "Unknown" },
];

export default function FlashcardFilters({
  documents,
  documentId,
  onDocumentChange,
  status,
  onStatusChange,
  counts,
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div
        role="group"
        aria-label="Filter by status"
        className="flex flex-wrap gap-2"
      >
        {statuses.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            aria-pressed={status === value}
            onClick={() => onStatusChange(value)}
            className={`cursor-pointer rounded-lg border px-3 py-2 text-sm font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
              status === value
                ? "border-flashcards bg-flashcards-soft text-flashcards"
                : "border-line bg-white text-muted hover:border-slate-300 hover:text-ink"
            }`}
          >
            {label} ({counts[value]})
          </button>
        ))}
      </div>

      <DocumentFilter
        documents={documents}
        value={documentId}
        onChange={onDocumentChange}
      />
    </div>
  );
}
