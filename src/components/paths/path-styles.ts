import { ChartLine, CloudCog, CodeXml, Cpu, ShieldCheck, Smartphone, type LucideIcon } from "lucide-react";
import type { PathArt, PathLevel, PathTone } from "@/lib/paths";

export const pathIcons: Record<PathArt, LucideIcon> = {
  ai: Cpu,
  web: CodeXml,
  security: ShieldCheck,
  data: ChartLine,
  cloud: CloudCog,
  mobile: Smartphone,
};

export const toneTile: Record<PathTone, string> = {
  blue: "bg-tone-blue-soft text-tone-blue",
  violet: "bg-tone-violet-soft text-tone-violet",
  green: "bg-tone-green-soft text-tone-green",
  amber: "bg-tone-amber-soft text-tone-amber",
};

export const levelChip: Record<PathLevel, string> = {
  Beginner: "bg-tone-green-soft text-tone-green",
  Intermediate: "bg-tone-blue-soft text-tone-blue",
  Advanced: "bg-tone-violet-soft text-tone-violet",
};
