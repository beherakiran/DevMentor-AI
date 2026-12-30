"use client";

import { SendHorizontal, Square } from "@/components/icons";
import Button from "@/components/ui/Button";

const MAX_LENGTH = 2000;

export default function ChatComposer({
  value,
  onChange,
  onSend,
  onStop,
  generating,
}) {
  const length = value.trim().length;
  const tooLong = length > MAX_LENGTH;
  const canSend = length > 0 && !tooLong && !generating;

  function handleSubmit(event) {
    event.preventDefault();
    if (canSend) onSend(value.trim());
  }

  function handleKeyDown(event) {
    if (
      event.key === "Enter" &&
      !event.shiftKey &&
      !event.nativeEvent.isComposing
    ) {
      handleSubmit(event);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="shrink-0 border-t border-line bg-white p-3 sm:p-4"
    >
      <div className="flex items-end gap-2 sm:gap-3">
        <label htmlFor="chat-message" className="sr-only">
          Your question
        </label>
        <textarea
          id="chat-message"
          rows={2}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Ask a question about your documents"
          aria-describedby="chat-hint"
          aria-invalid={tooLong}
          className="field-sizing-content max-h-40 min-h-11 min-w-0 flex-1 resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-base text-ink outline-none placeholder:text-muted focus:border-primary focus:ring-3 focus:ring-blue-100"
        />
        {generating ? (
          <Button
            variant="secondary"
            className="h-11 shrink-0 gap-2"
            onClick={onStop}
          >
            <Square className="size-4" />
            Stop
          </Button>
        ) : (
          <Button
            type="submit"
            className="h-11 shrink-0 gap-2"
            disabled={!canSend}
          >
            <SendHorizontal className="size-4" />
            Send
          </Button>
        )}
      </div>
      <p
        id="chat-hint"
        className={`mt-2 text-xs ${tooLong ? "text-red-700" : "text-muted"}`}
      >
        {tooLong
          ? `Your question is ${length} characters. The limit is ${MAX_LENGTH}.`
          : "Enter to send, Shift+Enter for a new line."}
      </p>
    </form>
  );
}
