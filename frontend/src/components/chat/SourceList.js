import { FileText } from "@/components/icons";

export default function SourceList({ sources }) {
  return (
    <div className="mt-4 border-t border-line pt-3">
      <p className="text-xs font-semibold text-muted">Sources</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {sources.map((source) => (
          <li
            key={source.number}
            className="flex max-w-full items-center gap-2 rounded-lg bg-documents-soft px-2.5 py-1.5 text-xs text-ink"
          >
            <span className="font-semibold text-documents">
              {source.number}
            </span>
            <FileText className="size-4 text-documents" />
            <span className="min-w-0 truncate font-medium">{source.title}</span>
            <span className="shrink-0">Page {source.page}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
