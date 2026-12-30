import FeaturePlaceholder from "@/components/dashboard/FeaturePlaceholder";
import { Layers } from "@/components/icons";

export const metadata = { title: "Flashcards | DevMentor AI" };

export default function FlashcardsPage() {
  return (
    <FeaturePlaceholder
      title="Flashcards"
      description="Revise key concepts in short sessions."
      icon={Layers}
      accent="flashcards"
      comingNext="You will be able to generate and review flashcards here."
    />
  );
}
