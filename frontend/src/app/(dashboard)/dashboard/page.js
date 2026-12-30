import Link from "next/link";
import EmptyState from "@/components/dashboard/EmptyState";
import OverviewCard from "@/components/dashboard/OverviewCard";
import QuickActionCard from "@/components/dashboard/QuickActionCard";
import WelcomeSection from "@/components/dashboard/WelcomeSection";
import {
  Activity,
  MessageSquare,
  FileText,
  Layers,
  ClipboardList,
  CalendarDays,
} from "@/components/icons";
import { buttonStyles } from "@/components/ui/Button";

export const metadata = { title: "Dashboard | DevMentor AI" };

const overview = [
  { label: "Uploaded Documents", icon: FileText, accent: "documents" },
  { label: "Flashcards", icon: Layers, accent: "flashcards" },
  { label: "Quizzes", icon: ClipboardList, accent: "quizzes" },
  { label: "Study Plans", icon: CalendarDays, accent: "studyPlan" },
];

const quickActions = [
  {
    title: "Upload a PDF",
    description: "Add your own study material.",
    href: "/documents",
    icon: FileText,
    accent: "documents",
  },
  {
    title: "Start AI Chat",
    description: "Ask questions about your documents.",
    href: "/chat",
    icon: MessageSquare,
    accent: "chat",
  },
  {
    title: "Generate Flashcards",
    description: "Turn key ideas into quick revision.",
    href: "/flashcards",
    icon: Layers,
    accent: "flashcards",
  },
  {
    title: "Take a Quiz",
    description: "Check how much you remember.",
    href: "/quizzes",
    icon: ClipboardList,
    accent: "quizzes",
  },
];

const sectionTitle = "mb-4 text-lg font-semibold text-ink";

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <WelcomeSection />

      <section aria-labelledby="overview-title">
        <h2 id="overview-title" className={sectionTitle}>
          Overview
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {overview.map((item) => (
            <OverviewCard key={item.label} {...item} />
          ))}
        </div>
      </section>

      <section aria-labelledby="actions-title">
        <h2 id="actions-title" className={sectionTitle}>
          Quick Actions
        </h2>
        <div className="grid gap-4 sm:grid-cols-2">
          {quickActions.map((action) => (
            <QuickActionCard key={action.href} {...action} />
          ))}
        </div>
      </section>

      <div className="grid gap-8 lg:grid-cols-5 lg:gap-4">
        <section
          aria-labelledby="activity-title"
          className="flex flex-col lg:col-span-3"
        >
          <h2 id="activity-title" className={sectionTitle}>
            Learning Activity
          </h2>
          <EmptyState
            icon={Activity}
            accent="documents"
            title="No activity to show yet"
            description="Your learning activity, such as chats, flashcards and quizzes, will appear here."
            className="flex-1"
          />
        </section>

        <section
          aria-labelledby="plan-title"
          className="flex flex-col lg:col-span-2"
        >
          <h2 id="plan-title" className={sectionTitle}>
            Study Plan
          </h2>
          <EmptyState
            icon={CalendarDays}
            accent="studyPlan"
            title="No study plan to show yet"
            description="A study plan breaks your goal into small daily tasks. Yours will be previewed here."
            className="flex-1"
          >
            <Link
              href="/study-plan"
              className={`mt-5 ${buttonStyles()}`}
            >
              Go to Study Plan
            </Link>
          </EmptyState>
        </section>
      </div>
    </div>
  );
}
