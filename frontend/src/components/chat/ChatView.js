"use client";

import { useState } from "react";
import ErrorState from "@/components/dashboard/ErrorState";
import NoDocuments from "@/components/documents/NoDocuments";
import { Plus, Sparkles } from "@/components/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Select from "@/components/ui/Select";
import Skeleton from "@/components/ui/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import { useChat } from "@/hooks/useChat";
import ChatComposer from "./ChatComposer";
import MessageList from "./MessageList";

export default function ChatView() {
  const { data, error, reload } = useApiData("/api/documents");
  const { messages, generating, sendMessage, stop, reset } = useChat();
  const [documentId, setDocumentId] = useState("");
  const [draft, setDraft] = useState("");
  const documents = data?.documents;
  const started = messages.length > 0;

  async function ask(question, previous) {
    const answered = await sendMessage(
      question,
      documentId || undefined,
      previous,
    );
    if (!answered) {
      setDraft((current) => (current ? `${question}\n${current}` : question));
    }
  }

  function handleSend(question) {
    setDraft("");
    ask(question);
  }

  function handleRetry() {
    ask(messages.at(-2).content, messages.slice(0, -2));
  }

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
      <>
        <p role="status" className="sr-only">
          Loading your documents...
        </p>
        <Skeleton className="h-11 shrink-0" />
        <Skeleton className="flex-1" />
      </>
    );
  }

  if (documents.length === 0) {
    return (
      <NoDocuments description="AI Chat answers questions using your own PDFs, so it needs at least one." />
    );
  }

  return (
    <>
      <div className="flex shrink-0 items-end gap-3">
        <div className="min-w-0 flex-1 sm:max-w-sm">
          <label
            htmlFor="chat-document"
            className="text-sm font-medium text-ink"
          >
            Answer from
          </label>
          <Select
            id="chat-document"
            value={documentId}
            onChange={(event) => setDocumentId(event.target.value)}
            disabled={started}
            aria-describedby={started ? "chat-document-hint" : undefined}
            className="mt-1.5"
          >
            <option value="">All documents</option>
            {documents.map((item) => (
              <option key={item._id} value={item._id}>
                {item.title}
              </option>
            ))}
          </Select>
        </div>
        {started && (
          <>
            <Button
              variant="secondary"
              className="h-11 shrink-0 gap-2"
              onClick={reset}
              disabled={generating}
            >
              <Plus className="size-4" />
              New chat
            </Button>
            <p
              id="chat-document-hint"
              className="hidden pb-3 text-sm text-muted md:block"
            >
              Start a new chat to change the document.
            </p>
          </>
        )}
      </div>

      <Card className="flex min-h-0 flex-1 flex-col overflow-hidden">
        {started ? (
          <MessageList
            messages={messages}
            generating={generating}
            onRetry={handleRetry}
          />
        ) : (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto bg-canvas p-6 text-center">
            <span className="rounded-2xl bg-chat-soft p-4 text-chat">
              <Sparkles className="size-6" />
            </span>
            <p className="mt-4 font-medium text-ink">
              Ask about your documents
            </p>
            <p className="mt-1 max-w-sm text-sm text-pretty text-muted">
              Answers use your PDFs first and show the pages they are based on.
              Anything else is marked as general AI knowledge.
            </p>
          </div>
        )}
        <ChatComposer
          value={draft}
          onChange={setDraft}
          onSend={handleSend}
          onStop={stop}
          generating={generating}
        />
      </Card>
    </>
  );
}
