"use client";

import { useEffect, useRef, useState } from "react";
import { toSentences } from "@/lib/speech";

const START_TIMEOUT_MS = 5000;

export function useSpeech(onError) {
  const [speaking, setSpeaking] = useState(false);
  const currentRef = useRef(null);

  useEffect(() => () => cancel(), []);

  function cancel() {
    if (!currentRef.current) return;
    clearTimeout(currentRef.current.timer);
    currentRef.current = null;
    window.speechSynthesis.cancel();
  }

  function stop() {
    cancel();
    setSpeaking(false);
  }

  function speak(markdown) {
    if (!("speechSynthesis" in window)) {
      onError("This browser cannot read answers aloud.");
      return;
    }
    cancel();

    const utterances = toSentences(markdown).map(
      (sentence) => new SpeechSynthesisUtterance(sentence),
    );
    if (utterances.length === 0) return;

    function fail(message) {
      if (currentRef.current !== current) return;
      stop();
      onError(message);
    }

    const current = {
      utterances,
      timer: setTimeout(
        () => fail("The speech did not start. Press Play answer to try again."),
        START_TIMEOUT_MS,
      ),
    };
    currentRef.current = current;

    for (const utterance of utterances) {
      utterance.onstart = () => clearTimeout(current.timer);
      utterance.onerror = (event) =>
        fail(
          event.error === "not-allowed"
            ? "Your browser blocked automatic speech. Press Play answer to hear it."
            : "The answer could not be read aloud. Press Play answer to try again.",
        );
    }
    utterances.at(-1).onend = () => {
      if (currentRef.current === current) stop();
    };

    setSpeaking(true);
    utterances.forEach((item) => window.speechSynthesis.speak(item));
  }

  return { speaking, speak, stop };
}
