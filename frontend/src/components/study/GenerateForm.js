"use client";

import { useState } from "react";
import { toast } from "react-toastify";
import { LoaderCircle, Sparkles } from "@/components/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { api } from "@/lib/api";

export default function GenerateForm({
  title,
  hint,
  busyHint,
  path,
  counts,
  defaultCount,
  unit,
  documents,
  getSuccessMessage,
  onGenerated,
}) {
  const [documentId, setDocumentId] = useState("");
  const [topic, setTopic] = useState("");
  const [count, setCount] = useState(defaultCount);
  const [generating, setGenerating] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (generating) return;
    setGenerating(true);

    try {
      const data = await api.post(path, {
        documentId,
        topic,
        count,
      });
      toast.success(getSuccessMessage(data));
      onGenerated();
    } catch (err) {
      toast.error(err.message);
    } finally {
      setGenerating(false);
    }
  }

  return (
    <Card className="p-5">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <p role="status" className="mt-0.5 text-sm text-muted">
        {generating ? busyHint : hint}
      </p>

      <form
        onSubmit={handleSubmit}
        className="mt-5 grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-[2fr_2fr_1fr_auto]"
      >
        <div>
          <label htmlFor="generate-document" className="text-sm font-medium">
            Document
          </label>
          <Select
            id="generate-document"
            className="mt-1.5"
            required
            disabled={generating}
            value={documentId}
            onChange={(event) => setDocumentId(event.target.value)}
          >
            <option value="">Choose a document</option>
            {documents.map((item) => (
              <option key={item._id} value={item._id}>
                {item.title}
              </option>
            ))}
          </Select>
        </div>

        <div>
          <label htmlFor="generate-topic" className="text-sm font-medium">
            Topic (optional)
          </label>
          <Input
            id="generate-topic"
            className="mt-1.5 h-11"
            maxLength={100}
            placeholder="For example, caching"
            disabled={generating}
            value={topic}
            onChange={(event) => setTopic(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="generate-count" className="text-sm font-medium">
            Up to
          </label>
          <Select
            id="generate-count"
            className="mt-1.5"
            disabled={generating}
            value={count}
            onChange={(event) => setCount(Number(event.target.value))}
          >
            {counts.map((option) => (
              <option key={option} value={option}>
                {option} {unit}
              </option>
            ))}
          </Select>
        </div>

        <Button type="submit" className="h-11 gap-2" disabled={generating}>
          {generating ? (
            <LoaderCircle className="size-4 animate-spin motion-reduce:animate-none" />
          ) : (
            <Sparkles className="size-4" />
          )}
          {generating ? "Generating..." : "Generate"}
        </Button>
      </form>
    </Card>
  );
}
