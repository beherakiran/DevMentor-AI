import PageHeading from "@/components/dashboard/PageHeading";
import VoiceView from "@/components/voice/VoiceView";

export const metadata = { title: "Voice Mode | DevMentor AI" };

export default function VoicePage() {
  return (
    <div className="space-y-6">
      <PageHeading
        title="Voice Mode"
        description="Ask about your documents out loud and listen to the answer."
      />
      <VoiceView />
    </div>
  );
}
