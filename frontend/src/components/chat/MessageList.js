"use client";

import { useEffect, useRef } from "react";
import ChatMessage from "./ChatMessage";

const NEAR_BOTTOM = 80;

export default function MessageList({ messages, generating, onRetry }) {
  const listRef = useRef(null);
  const followRef = useRef(true);
  const count = messages.length;

  useEffect(() => {
    followRef.current = true;
  }, [count]);

  useEffect(() => {
    const list = listRef.current;
    if (followRef.current) list.scrollTop = list.scrollHeight;
  }, [messages]);

  function handleScroll() {
    const { scrollHeight, scrollTop, clientHeight } = listRef.current;
    followRef.current = scrollHeight - scrollTop - clientHeight < NEAR_BOTTOM;
  }

  return (
    <div
      ref={listRef}
      onScroll={handleScroll}
      role="region"
      aria-label="Conversation"
      tabIndex={0}
      className="relative min-h-0 flex-1 overflow-y-auto bg-canvas p-4 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:p-6"
    >
      <ul className="space-y-6">
        {messages.map((message, index) => (
          <ChatMessage
            key={index}
            message={message}
            onRetry={!generating && index === count - 1 ? onRetry : undefined}
          />
        ))}
      </ul>
      <p role="status" className="sr-only">
        {generating ? "Generating answer" : "Answer finished"}
      </p>
    </div>
  );
}
