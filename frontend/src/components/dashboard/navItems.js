import {
  MessageSquare,
  LayoutDashboard,
  FileText,
  Layers,
  ClipboardList,
  CalendarDays,
  Mic,
} from "@/components/icons";

export const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "My Documents", href: "/documents", icon: FileText },
  { label: "AI Chat", href: "/chat", icon: MessageSquare },
  { label: "Flashcards", href: "/flashcards", icon: Layers },
  { label: "Quizzes", href: "/quizzes", icon: ClipboardList },
  { label: "Study Plan", href: "/study-plan", icon: CalendarDays },
  { label: "Voice Mode", href: "/voice", icon: Mic },
];

export function isActivePath(pathname, href) {
  return pathname === href || pathname.startsWith(`${href}/`);
}
