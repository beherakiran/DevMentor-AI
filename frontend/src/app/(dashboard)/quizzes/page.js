import FeaturePlaceholder from "@/components/dashboard/FeaturePlaceholder";
import { ClipboardList } from "@/components/icons";

export const metadata = { title: "Quizzes | DevMentor AI" };

export default function QuizzesPage() {
  return (
    <FeaturePlaceholder
      title="Quizzes"
      description="Test your understanding of what you have learned."
      icon={ClipboardList}
      accent="quizzes"
      comingNext="You will be able to generate quizzes and see your results here."
    />
  );
}
