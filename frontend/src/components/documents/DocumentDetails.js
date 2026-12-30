"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import EmptyState from "@/components/dashboard/EmptyState";
import ErrorState from "@/components/dashboard/ErrorState";
import PageHeading from "@/components/dashboard/PageHeading";
import { ArrowLeft, FileText, Trash2 } from "@/components/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import { formatDate, formatFileSize } from "@/lib/documents";
import DeleteDocumentDialog from "./DeleteDocumentDialog";

export default function DocumentDetails({ id }) {
  const router = useRouter();
  const { data, error, reload } = useApiData(
    `/api/documents/${encodeURIComponent(id)}`,
  );
  const [confirming, setConfirming] = useState(false);
  const item = data?.document;

  function renderContent() {
    if (error?.status === 404 || error?.status === 400) {
      return (
        <EmptyState
          icon={FileText}
          title="Document not found"
          description="It may have been deleted, or the link is incorrect."
        />
      );
    }

    if (error) {
      return (
        <ErrorState
          title="This document could not be loaded"
          error={error}
          onRetry={reload}
        />
      );
    }

    if (!item) {
      return (
        <>
          <p role="status" className="sr-only">
            Loading document...
          </p>
          <Skeleton className="h-9 w-64 max-w-full" />
          <Skeleton className="h-44" />
        </>
      );
    }

    const details = [
      { label: "Pages", value: item.pageCount },
      { label: "File size", value: formatFileSize(item.size) },
      { label: "Uploaded", value: formatDate(item.createdAt) },
      { label: "Searchable text sections", value: item.chunkCount },
    ];

    return (
      <>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <PageHeading title={item.title} description="Document details" />
          <Button
            variant="secondary"
            className="shrink-0 gap-2"
            onClick={() => setConfirming(true)}
          >
            <Trash2 />
            Delete
          </Button>
        </div>

        <Card as="dl" className="grid gap-6 p-5 sm:grid-cols-2 sm:p-6">
          {details.map(({ label, value }) => (
            <div key={label}>
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="mt-1 font-medium text-ink">{value}</dd>
            </div>
          ))}
        </Card>
      </>
    );
  }

  return (
    <div className="space-y-6">
      <Link
        href="/documents"
        className="inline-flex items-center gap-2 rounded text-sm font-medium text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
      >
        <ArrowLeft className="size-4" />
        Back to documents
      </Link>

      {renderContent()}

      <DeleteDocumentDialog
        item={confirming ? item : null}
        onClose={() => setConfirming(false)}
        onDeleted={() => router.replace("/documents")}
      />
    </div>
  );
}
