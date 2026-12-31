import PageHeading from "@/components/dashboard/PageHeading";
import FlashcardsView from "@/components/flashcards/FlashcardsView";

export const metadata = { title: "Flashcards | DevMentor AI" };

export default function FlashcardsPage() {
  return (
    <div className="space-y-6">
      <PageHeading
        title="Flashcards"
        description="Revise key concepts in short sessions."
      />
      <FlashcardsView />
    </div>
  );
}
