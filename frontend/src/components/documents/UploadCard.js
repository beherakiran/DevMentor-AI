"use client";

import { useRef, useState } from "react";
import { toast } from "react-toastify";
import { LoaderCircle, Upload } from "@/components/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import { api } from "@/lib/api";
import { validatePdf } from "@/lib/documents";

export default function UploadCard({ onUploaded }) {
  const inputRef = useRef(null);
  const [fileName, setFileName] = useState(null);
  const uploading = fileName !== null;

  async function handleChange(event) {
    const file = event.target.files[0];
    event.target.value = "";
    if (!file) return;

    const problem = validatePdf(file);
    if (problem) {
      toast.error(problem);
      return;
    }

    const formData = new FormData();
    formData.append("file", file);
    setFileName(file.name);

    try {
      const data = await api.post("/api/documents/upload", formData);
      toast.success(`"${data.document.title}" uploaded.`);
      onUploaded();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setFileName(null);
    }
  }

  return (
    <Card className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h2 className="font-medium text-ink">Upload a PDF</h2>
        <p role="status" className="mt-0.5 text-sm wrap-anywhere text-muted">
          {uploading
            ? `Uploading and processing "${fileName}". This can take a moment.`
            : "One text-based PDF at a time, up to 10 MB and 300 pages."}
        </p>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="application/pdf,.pdf"
        aria-label="PDF file"
        onChange={handleChange}
        className="hidden"
      />
      <Button
        className="shrink-0 gap-2"
        disabled={uploading}
        onClick={() => inputRef.current.click()}
      >
        {uploading ? (
          <LoaderCircle className="animate-spin motion-reduce:animate-none" />
        ) : (
          <Upload />
        )}
        {uploading ? "Uploading..." : "Choose PDF"}
      </Button>
    </Card>
  );
}
