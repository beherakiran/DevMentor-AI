import PageHeading from "@/components/dashboard/PageHeading";
import QuizzesView from "@/components/quizzes/QuizzesView";

export const metadata = { title: "Quizzes | DevMentor AI" };

export default function QuizzesPage() {
  return (
    <div className="space-y-6">
      <PageHeading
        title="Quizzes"
        description="Test your understanding of what you have learned."
      />
      <QuizzesView />
    </div>
  );
}
