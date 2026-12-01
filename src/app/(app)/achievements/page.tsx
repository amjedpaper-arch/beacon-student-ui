import type { Metadata } from "next";
import { AchievementsPage } from "@/views/achievements";

export const metadata: Metadata = {
  title: "Achievements — Beacon",
  description: "Points, levels, badges, streaks and challenges.",
  openGraph: { title: "Achievements — Beacon", description: "Points, levels, badges, streaks and challenges.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <AchievementsPage />;
}
