import Link from "next/link";
import { FileText, Trash2 } from "@/components/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { formatDate, formatFileSize, formatPages } from "@/lib/documents";

export default function DocumentCard({ item, onDelete }) {
  return (
    <Card
      as="li"
      className="relative flex items-center gap-4 p-4 transition hover:border-blue-300 hover:shadow-md sm:p-5"
    >
      <span className="rounded-lg bg-documents-soft p-2.5 text-documents">
        <FileText />
      </span>
      <div className="min-w-0 flex-1">
        <Link
          href={`/documents/${item._id}`}
          className="block rounded font-medium text-ink after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-primary"
        >
          <span className="block truncate">{item.title}</span>
        </Link>
        <p className="mt-0.5 text-sm text-muted">
          {formatPages(item.pageCount)} · {formatFileSize(item.size)} ·{" "}
          {formatDate(item.createdAt)}
        </p>
      </div>
      <div className="relative">
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Delete ${item.title}`}
          onClick={onDelete}
        >
          <Trash2 />
        </Button>
      </div>
    </Card>
  );
}
