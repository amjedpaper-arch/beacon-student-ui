import {
  BookOpen,
  CalendarDays,
  FileText,
  FolderKanban,
  GraduationCap,
  TrendingUp,
  LayoutGrid,
  Lock,
  Map,
  Rows3,
  Settings,
  Sparkles,
  Trophy,
  LifeBuoy,
  HeartPulse,
  SquareCheckBig,
  type LucideIcon,
} from "lucide-react";
import type { MessageKey } from "./i18n-dict";
import type { Localized } from "./i18n";

export type NavItem = {
  key: MessageKey;
  icon: LucideIcon;
  to?: "/" | "/courses" | "/academic-tasks" | "/planner" | "/private-notes" | "/skills" | "/learning-paths" | "/projects" | "/career" | "/portfolio" | "/cv-builder" | "/recommendations" | "/achievements" | "/support" | "/wellbeing" | "/settings";
};

export const navItems: NavItem[] = [
  { key: "nav.dashboard", icon: LayoutGrid, to: "/" },
  { key: "nav.courses", icon: BookOpen, to: "/courses" },
  { key: "nav.tasks", icon: SquareCheckBig, to: "/academic-tasks" },
  { key: "nav.planner", icon: CalendarDays, to: "/planner" },
  { key: "nav.notes", icon: Lock, to: "/private-notes" },
  { key: "nav.skills", icon: TrendingUp, to: "/skills" },
  { key: "nav.paths", icon: Map, to: "/learning-paths" },
  { key: "nav.projects", icon: FolderKanban, to: "/projects" },
  { key: "nav.career", icon: GraduationCap, to: "/career" },
  { key: "nav.portfolio", icon: Rows3, to: "/portfolio" },
  { key: "nav.cv", icon: FileText, to: "/cv-builder" },
  { key: "nav.recommendations", icon: Sparkles, to: "/recommendations" },
  { key: "nav.achievements", icon: Trophy, to: "/achievements" },
  { key: "nav.support", icon: LifeBuoy, to: "/support" },
  { key: "nav.wellbeing", icon: HeartPulse, to: "/wellbeing" },
  { key: "nav.settings", icon: Settings, to: "/settings" },
];

export const student = {
  name: { en: "Ghada", ar: "غادة" } satisfies Localized,
  fullName: { en: "Ghada Ahmed", ar: "غادة أحمد" } satisfies Localized,
  studentId: "STU-2026-0145",
};

export const appVersion = "1.0.0";

/** Upcoming tasks and the next best action are derived from the task list (see lib/tasks.ts), not stored here. */
export const academic = { gpa: 3.78, scale: 4.0, semesterProgress: 72 };

export const weeklyStudy = [
  { day: "Mon", hours: 2.4 },
  { day: "Tue", hours: 3.6 },
  { day: "Wed", hours: 2.4 },
  { day: "Thu", hours: 4.4 },
  { day: "Fri", hours: 3.0 },
  { day: "Sat", hours: 1.8 },
  { day: "Sun", hours: 1.2 },
] as const;

export const weeklyChangePercent = 18;
