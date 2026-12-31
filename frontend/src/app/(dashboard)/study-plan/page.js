import PageHeading from "@/components/dashboard/PageHeading";
import StudyPlanView from "@/components/study-plan/StudyPlanView";

export const metadata = { title: "Study Plan | DevMentor AI" };

export default function StudyPlanPage() {
  return (
    <div className="space-y-6">
      <PageHeading
        title="Study Plan"
        description="Organise your learning into manageable steps."
      />
      <StudyPlanView />
    </div>
  );
}
