"use client";

import { useEffect, useRef } from "react";

export const MAX_RECORDING_SECONDS = 60;

const MIME_TYPES = ["audio/webm;codecs=opus", "audio/mp4"];

const microphoneErrors = {
  NotAllowedError:
    "Microphone access is blocked. Allow it in your browser's site settings and try again.",
  NotFoundError: "No microphone was found. Connect one and try again.",
  NotReadableError:
    "Your microphone is being used by another app. Close that app and try again.",
};

async function openMicrophone() {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) {
    throw new Error(
      "Recording is not available here. Use a recent browser and a secure (HTTPS) address.",
    );
  }
  try {
    return await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch (err) {
    throw new Error(
      microphoneErrors[err.name] ??
        "Your microphone could not be started. Please try again.",
    );
  }
}

export function useRecorder() {
  const recorderRef = useRef(null);
  const mountedRef = useRef(false);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      stop();
    };
  }, []);

  function capture(stream, onStart) {
    return new Promise((resolve, reject) => {
      const mimeType = MIME_TYPES.find((type) =>
        MediaRecorder.isTypeSupported(type),
      );
      const recorder = new MediaRecorder(stream, mimeType ? { mimeType } : {});
      const chunks = [];

      recorder.ondataavailable = (event) => chunks.push(event.data);
      recorder.onerror = () =>
        reject(new Error("The recording failed. Please try again."));
      recorder.onstop = () =>
        resolve(new Blob(chunks, { type: recorder.mimeType.split(";")[0] }));

      recorderRef.current = recorder;
      recorder.start();
      onStart();
    });
  }

  async function record(onStart) {
    const stream = await openMicrophone();
    let timer;
    try {
      if (!mountedRef.current) return null;
      timer = setTimeout(stop, MAX_RECORDING_SECONDS * 1000);
      const recording = await capture(stream, onStart);
      return mountedRef.current ? recording : null;
    } finally {
      clearTimeout(timer);
      stream.getTracks().forEach((track) => track.stop());
    }
  }

  function stop() {
    if (recorderRef.current?.state === "recording") recorderRef.current.stop();
  }

  return { record, stop };
}
