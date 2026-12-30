import FeaturePlaceholder from "@/components/dashboard/FeaturePlaceholder";
import { FileText } from "@/components/icons";

export const metadata = { title: "My Documents | DevMentor AI" };

export default function DocumentsPage() {
  return (
    <FeaturePlaceholder
      title="My Documents"
      description="Keep all your study material in one place."
      icon={FileText}
      comingNext="You will be able to upload PDFs and manage them here."
    />
  );
}
