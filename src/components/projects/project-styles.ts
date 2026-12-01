import {
  BookOpen,
  BrainCircuit,
  ChartColumnBig,
  Cloud,
  CodeXml,
  GraduationCap,
  HeartPulse,
  Layers,
  MapPinned,
  MessagesSquare,
  MonitorCheck,
  ShoppingBag,
  User,
  Users,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import type { ProjectArt, ProjectCategory, ProjectKind } from "@/lib/projects";

export const artIcons: Record<ProjectArt, LucideIcon> = {
  attendance: MonitorCheck,
  chart: ChartColumnBig,
  health: HeartPulse,
  ai: BrainCircuit,
  cloud: Cloud,
  learning: GraduationCap,
  shop: ShoppingBag,
  chat: MessagesSquare,
  map: MapPinned,
  game: Workflow,
  code: CodeXml,
};

/** Default picture for a new project of each type. */
export const categoryArt: Record<ProjectCategory, ProjectArt> = {
  Web: "code",
  Data: "chart",
  Mobile: "health",
  "AI/ML": "ai",
  Cloud: "cloud",
  Design: "learning",
};

export const kindIcons: Record<ProjectKind, LucideIcon> = { course: Layers, personal: User, team: Users };

export const kindTabIcon = { course: BookOpen } as const;

/** Each technology gets a stable colour dot so the same skill looks the same on every card. */
const TECH_TONES = [
  "bg-tone-violet",
  "bg-tone-blue",
  "bg-tone-green",
  "bg-tone-amber",
  "bg-tone-pink",
] as const;

export function techTone(name: string): string {
  let h = 0;
  for (const ch of name.toLowerCase()) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return TECH_TONES[h % TECH_TONES.length]!;
}
