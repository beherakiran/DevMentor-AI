import FeaturePlaceholder from "@/components/dashboard/FeaturePlaceholder";
import { MessageSquare } from "@/components/icons";

export const metadata = { title: "AI Chat | DevMentor AI" };

export default function ChatPage() {
  return (
    <FeaturePlaceholder
      title="AI Chat"
      description="Ask questions and learn from your own documents."
      icon={MessageSquare}
      accent="chat"
    />
  );
}
