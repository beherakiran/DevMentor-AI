import FeaturePlaceholder from "@/components/dashboard/FeaturePlaceholder";
import { Mic } from "@/components/icons";

export const metadata = { title: "Voice Mode | DevMentor AI" };

export default function VoicePage() {
  return (
    <FeaturePlaceholder
      title="Voice Mode"
      description="Learn hands-free by talking to your AI mentor."
      icon={Mic}
      accent="voice"
      comingNext="You will be able to have spoken conversations with your AI mentor here."
    />
  );
}
