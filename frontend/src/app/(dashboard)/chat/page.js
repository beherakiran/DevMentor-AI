import ChatView from "@/components/chat/ChatView";
import PageHeading from "@/components/dashboard/PageHeading";

export const metadata = { title: "AI Chat | DevMentor AI" };

export default function ChatPage() {
  return (
    <div className="flex h-[calc(100dvh-7rem)] min-h-96 flex-col gap-4 sm:h-[calc(100dvh-8rem)]">
      <div className="max-sm:sr-only">
        <PageHeading
          title="AI Chat"
          description="Ask questions and learn from your own documents."
        />
      </div>
      <ChatView />
    </div>
  );
}
