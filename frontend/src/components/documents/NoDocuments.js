import Link from "next/link";
import EmptyState from "@/components/dashboard/EmptyState";
import { FileText } from "@/components/icons";
import { buttonStyles } from "@/components/ui/Button";

export default function NoDocuments({ description }) {
  return (
    <EmptyState
      icon={FileText}
      accent="documents"
      title="Upload a document first"
      description={description}
    >
      <Link href="/documents" className={`mt-5 ${buttonStyles()}`}>
        Go to My Documents
      </Link>
    </EmptyState>
  );
}
