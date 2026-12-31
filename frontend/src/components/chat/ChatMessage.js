import { Info, LoaderCircle, RotateCcw, Sparkles } from "@/components/icons";
import Button from "@/components/ui/Button";
import { GENERAL_LABEL } from "@/lib/chat";
import AnswerText from "./AnswerText";
import SourceList from "./SourceList";

export default function ChatMessage({ message, onRetry }) {
  if (message.role === "user") {
    return (
      <li className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-3 wrap-anywhere whitespace-pre-wrap text-white sm:max-w-[75%]">
        <span className="sr-only">You: </span>
        {message.content}
      </li>
    );
  }

  const streaming = message.status === "streaming";

  return (
    <li className="flex items-start gap-3">
      <span className="hidden rounded-lg bg-chat-soft p-2 text-chat sm:block">
        <Sparkles />
      </span>
      <div className="max-w-full min-w-0 rounded-2xl rounded-tl-md border border-line bg-white px-4 py-3 wrap-anywhere shadow-xs sm:max-w-[85%]">
        <span className="sr-only">DevMentor AI: </span>

        {message.isGeneral && (
          <p className="mb-3 flex items-start gap-2 rounded-lg bg-quizzes-soft px-3 py-2 text-sm font-medium text-ink">
            <Info className="mt-0.5 size-4 shrink-0 text-quizzes" />
            {GENERAL_LABEL}
          </p>
        )}

        {message.content && (
          <AnswerText
            content={message.content}
            sources={message.sources}
            streaming={streaming}
          />
        )}

        {streaming && (
          <p
            className={`flex items-center gap-2 text-sm text-muted ${message.content ? "mt-3" : ""}`}
          >
            <LoaderCircle className="size-4 animate-spin text-primary motion-reduce:animate-none" />
            {message.content
              ? "Generating answer..."
              : "Searching your documents..."}
          </p>
        )}

        {message.sources?.length > 0 && <SourceList sources={message.sources} />}

        {message.status === "incomplete" && (
          <div role="alert" className="mt-3 border-t border-line pt-3">
            <p className="text-sm font-medium text-ink">{message.notice}</p>
            <p className="mt-0.5 text-sm text-muted">
              This answer is incomplete and was not saved.
            </p>
            {onRetry && (
              <Button
                variant="secondary"
                className="mt-3 gap-2"
                onClick={onRetry}
              >
                <RotateCcw className="size-4" />
                Try again
              </Button>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
