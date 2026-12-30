"use client";

import { useState } from "react";
import EmptyState from "@/components/dashboard/EmptyState";
import ErrorState from "@/components/dashboard/ErrorState";
import { FileText } from "@/components/icons";
import Skeleton from "@/components/ui/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import DeleteDocumentDialog from "./DeleteDocumentDialog";
import DocumentCard from "./DocumentCard";
import UploadCard from "./UploadCard";

export default function DocumentsView() {
  const { data, error, reload } = useApiData("/api/documents");
  const [itemToDelete, setItemToDelete] = useState(null);
  const documents = data?.documents;

  function renderList() {
    if (error) {
      return (
        <ErrorState
          title="Your documents could not be loaded"
          error={error}
          onRetry={reload}
        />
      );
    }

    if (!documents) {
      return (
        <div className="space-y-3">
          <p role="status" className="sr-only">
            Loading your documents...
          </p>
          {[1, 2, 3].map((row) => (
            <Skeleton key={row} className="h-20" />
          ))}
        </div>
      );
    }

    if (documents.length === 0) {
      return (
        <EmptyState
          icon={FileText}
          accent="documents"
          title="No documents yet"
          description="Upload your first PDF to start building your study material."
        />
      );
    }

    return (
      <ul className="space-y-3">
        {documents.map((item) => (
          <DocumentCard
            key={item._id}
            item={item}
            onDelete={() => setItemToDelete(item)}
          />
        ))}
      </ul>
    );
  }

  return (
    <>
      <UploadCard onUploaded={reload} />

      <section aria-labelledby="documents-title">
        <h2
          id="documents-title"
          className="mb-4 text-lg font-semibold text-ink"
        >
          Uploaded documents
          {documents?.length > 0 && !error && ` (${documents.length})`}
        </h2>
        {renderList()}
      </section>

      <DeleteDocumentDialog
        item={itemToDelete}
        onClose={() => setItemToDelete(null)}
        onDeleted={reload}
      />
    </>
  );
}
