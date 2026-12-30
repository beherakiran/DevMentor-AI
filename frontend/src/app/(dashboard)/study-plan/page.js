import FeaturePlaceholder from "@/components/dashboard/FeaturePlaceholder";
import { CalendarDays } from "@/components/icons";

export const metadata = { title: "Study Plan | DevMentor AI" };

export default function StudyPlanPage() {
  return (
    <FeaturePlaceholder
      title="Study Plan"
      description="Organise your learning into manageable steps."
      icon={CalendarDays}
      accent="studyPlan"
      comingNext="You will be able to create a study plan and track its tasks here."
    />
  );
}
