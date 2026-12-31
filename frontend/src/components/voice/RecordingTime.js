"use client";

import { useEffect, useState } from "react";
import { MAX_RECORDING_SECONDS } from "@/hooks/useRecorder";

function formatSeconds(total) {
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export default function RecordingTime() {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <p className="text-sm text-muted tabular-nums">
      {formatSeconds(seconds)} of {formatSeconds(MAX_RECORDING_SECONDS)}
    </p>
  );
}
