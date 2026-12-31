import QuizView from "@/components/quizzes/QuizView";

export const metadata = { title: "Quiz | DevMentor AI" };

export default async function QuizPage({ params }) {
  const { id } = await params;

  return <QuizView key={id} id={id} />;
}
