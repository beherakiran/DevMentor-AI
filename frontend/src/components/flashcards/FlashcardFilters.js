import Select from "@/components/ui/Select";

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

      <div className="sm:w-64">
        <label htmlFor="filter-document" className="sr-only">
          Filter by document
        </label>
        <Select
          id="filter-document"
          value={documentId}
          onChange={(event) => onDocumentChange(event.target.value)}
        >
          <option value="">All documents</option>
          {documents.map((item) => (
            <option key={item._id} value={item._id}>
              {item.title}
            </option>
          ))}
        </Select>
      </div>
    </div>
  );
}
