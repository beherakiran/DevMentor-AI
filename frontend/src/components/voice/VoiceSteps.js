import { LoaderCircle, Mic, Sparkles, Volume2 } from "@/components/icons";

const steps = [
  { id: "recording", label: "Recording", icon: Mic },
  { id: "transcribing", label: "Transcribing", icon: LoaderCircle },
  { id: "thinking", label: "Thinking", icon: Sparkles },
  { id: "speaking", label: "Speaking", icon: Volume2 },
];

export default function VoiceSteps({ current }) {
  return (
    <ol
      aria-label="Progress"
      className="grid w-full max-w-2xl grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3"
    >
      {steps.map(({ id, label, icon: Icon }) => {
        const active = id === current;
        return (
          <li
            key={id}
            aria-current={active ? "step" : undefined}
            className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium ${
              active
                ? "border-voice bg-voice-soft text-voice"
                : "border-line bg-white text-muted"
            }`}
          >
            <Icon
              className={`size-4 ${active ? "animate-pulse motion-reduce:animate-none" : ""}`}
            />
            {label}
          </li>
        );
      })}
    </ol>
  );
}
