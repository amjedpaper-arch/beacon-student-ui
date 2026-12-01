import { BookOpen, Lightbulb, Play, User, type LucideIcon } from "lucide-react";
import type { NoteCategory, NoteTone } from "@/lib/notes";

export const categoryIcons: Record<NoteCategory, LucideIcon> = {
  study: BookOpen,
  lecture: Play,
  project: Lightbulb,
  personal: User,
};

/** Icon tile (soft background + strong icon colour) per tone. */
export const toneTile: Record<NoteTone, string> = {
  violet: "bg-tone-violet-soft text-tone-violet",
  green: "bg-tone-green-soft text-tone-green",
  amber: "bg-tone-amber-soft text-tone-amber",
  pink: "bg-tone-pink-soft text-tone-pink",
  blue: "bg-tone-blue-soft text-tone-blue",
};

/** Category chips always use the category colour. */
export const categoryChip: Record<NoteCategory, string> = {
  study: "bg-tone-violet-soft text-tone-violet",
  lecture: "bg-tone-green-soft text-tone-green",
  project: "bg-tone-amber-soft text-tone-amber",
  personal: "bg-tone-pink-soft text-tone-pink",
};
