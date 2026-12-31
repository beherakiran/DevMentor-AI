"use client";

import { useEffect, useRef, useState } from "react";
import ChatMessage from "@/components/chat/ChatMessage";
import ErrorState from "@/components/dashboard/ErrorState";
import NoDocuments from "@/components/documents/NoDocuments";
import {
  Mic,
  Plus,
  RotateCcw,
  Square,
  TriangleAlert,
  Volume2,
} from "@/components/icons";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Select from "@/components/ui/Select";
import Skeleton from "@/components/ui/Skeleton";
import { useApiData } from "@/hooks/useApiData";
import { useChat } from "@/hooks/useChat";
import { useRecorder } from "@/hooks/useRecorder";
import { useSpeech } from "@/hooks/useSpeech";
import { api } from "@/lib/api";
import { GENERAL_LABEL } from "@/lib/chat";
import { hasSound } from "@/lib/speech";
import RecordingTime from "./RecordingTime";
import VoiceSteps from "./VoiceSteps";

const hints = {
  idle: "Press Start recording and ask a question about your documents.",
  starting: "Allow microphone access if your browser asks for it.",
  recording: "Listening. Press Stop recording when you have finished.",
  transcribing: "Turning your recording into text.",
  thinking: "Searching your documents and writing an answer.",
  speaking: "Reading the answer aloud.",
};

export default function VoiceView() {
  const { data, error: loadError, reload } = useApiData("/api/documents");
  const { messages, sendMessage, reset } = useChat();
  const recorder = useRecorder();
  const [documentId, setDocumentId] = useState("");
  const [phase, setPhase] = useState("idle");
  const [question, setQuestion] = useState("");
  const [error, setError] = useState(null);
  const speech = useSpeech((message) => setError({ message }));
  const abortRef = useRef(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const documents = data?.documents;
  const busy = phase !== "idle";
  const current = phase === "idle" && speech.speaking ? "speaking" : phase;
  const started = messages.length > 0;
  const answer = messages.at(-2)?.content === question ? messages.at(-1) : null;

  function fail(message, retry) {
    setPhase("idle");
    setError({ message, retry });
  }

  function handleRetry() {
    const { recording, text } = error.retry;
    if (recording) {
      transcribe(recording);
    } else {
      const interrupted = answer?.status === "incomplete";
      ask(text, interrupted ? messages.slice(0, -2) : messages);
    }
  }

  async function handleRecord() {
    speech.stop();
    setError(null);
    setPhase("starting");

    try {
      const recording = await recorder.record(() => setPhase("recording"));
      if (!recording) return;

      setPhase("transcribing");
      if (await hasSound(recording)) {
        await transcribe(recording);
      } else {
        fail("Nothing was recorded. Check your microphone and speak again.");
      }
    } catch (err) {
      fail(err.message);
    }
  }

  async function transcribe(recording) {
    setError(null);
    setPhase("transcribing");
    const controller = new AbortController();
    abortRef.current = controller;

    const body = new FormData();
    const extension = recording.type.split("/")[1];
    body.append("audio", recording, `question.${extension}`);

    let text;
    try {
      const result = await api.post("/api/voice/transcribe", body, {
        signal: controller.signal,
      });
      text = result.text;
    } catch (err) {
      if (err.name !== "AbortError") {
        fail(err.message, { recording });
      }
      return;
    }
    await ask(text);
  }

  async function ask(text, previous) {
    speech.stop();
    setError(null);
    setQuestion(text);
    setPhase("thinking");

    const reply = await sendMessage(text, documentId || undefined, previous);
    if (!reply) {
      fail("Your question could not be answered.", { text });
      return;
    }
    setPhase("idle");
    if (reply.content) speakAnswer(reply);
    else fail("The answer was interrupted.", { text });
  }

  function handlePlay() {
    setError(null);
    speakAnswer(answer);
  }

  function speakAnswer({ content, isGeneral }) {
    speech.speak(isGeneral ? `${GENERAL_LABEL}\n${content}` : content);
  }

  function handleReset() {
    speech.stop();
    reset();
    setQuestion("");
    setError(null);
  }

  if (loadError) {
    return (
      <ErrorState
        title="Your documents could not be loaded"
        error={loadError}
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
        <Skeleton className="h-18" />
        <Skeleton className="h-64" />
      </>
    );
  }

  if (documents.length === 0) {
    return (
      <NoDocuments description="Voice Mode answers questions using your own PDFs, so it needs at least one." />
    );
  }

  return (
    <>
      <div className="flex items-end gap-3">
        <div className="min-w-0 flex-1 sm:max-w-sm">
          <label
            htmlFor="voice-document"
            className="text-sm font-medium text-ink"
          >
            Answer from
          </label>
          <Select
            id="voice-document"
            className="mt-1.5"
            value={documentId}
            onChange={(event) => setDocumentId(event.target.value)}
            disabled={started || busy}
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
          <Button
            variant="secondary"
            className="h-11 shrink-0 gap-2"
            onClick={handleReset}
            disabled={busy}
          >
            <Plus className="size-4" />
            Start over
          </Button>
        )}
      </div>

      <Card className="flex flex-col items-center gap-6 px-5 py-8 text-center">
        <VoiceSteps current={current} />

        <p role="status" className="text-sm text-ink">
          {hints[current]}
        </p>

        {phase === "recording" ? (
          <>
            <Button
              variant="danger"
              size="lg"
              className="gap-2"
              onClick={recorder.stop}
            >
              <Square className="size-5" />
              Stop recording
            </Button>
            <RecordingTime />
          </>
        ) : (
          <Button
            size="lg"
            className="gap-2"
            onClick={handleRecord}
            disabled={busy}
          >
            <Mic className="size-5" />
            Start recording
          </Button>
        )}

        {error && (
          <div
            role="alert"
            className="flex w-full max-w-2xl flex-col items-center gap-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-ink sm:flex-row sm:text-left"
          >
            <TriangleAlert className="size-5 shrink-0 text-red-700" />
            <div className="flex-1">
              <p className="font-semibold text-red-700">Error</p>
              <p>{error.message}</p>
            </div>
            {error.retry && (
              <Button
                variant="secondary"
                className="shrink-0 gap-2"
                onClick={handleRetry}
              >
                <RotateCcw className="size-4" />
                Try again
              </Button>
            )}
          </div>
        )}
      </Card>

      {question && (
        <Card as="section" aria-labelledby="question-title" className="p-5">
          <h2 id="question-title" className="text-sm font-semibold text-voice">
            Transcription
          </h2>
          <p className="mt-2 wrap-anywhere text-ink">{question}</p>
        </Card>
      )}

      {answer && (
        <section aria-labelledby="answer-title" className="space-y-4">
          <div className="flex min-h-10 items-center justify-between gap-3">
            <h2 id="answer-title" className="text-lg font-semibold text-ink">
              Answer
            </h2>
            {answer.status === "done" &&
              (speech.speaking ? (
                <Button
                  variant="secondary"
                  className="gap-2"
                  onClick={speech.stop}
                >
                  <Square className="size-4" />
                  Stop speaking
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  className="gap-2"
                  onClick={handlePlay}
                  disabled={busy}
                >
                  <Volume2 className="size-4" />
                  Play answer
                </Button>
              ))}
          </div>
          <ul>
            <ChatMessage message={answer} />
          </ul>
        </section>
      )}
    </>
  );
}
