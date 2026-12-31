import PageHeading from "@/components/dashboard/PageHeading";
import DocumentsView from "@/components/documents/DocumentsView";

export const metadata = { title: "My Documents | DevMentor AI" };

export default function DocumentsPage() {
  return (
    <div className="space-y-6">
      <PageHeading
        title="My Documents"
        description="Keep all your study material in one place."
      />
      <DocumentsView />
    </div>
  );
}
