import type { Metadata } from "next";
import { SkillsPage } from "@/views/skills";

export const metadata: Metadata = {
  title: "Skills — Beacon",
  description: "Your skill profile, levels and the next steps to grow each skill.",
  openGraph: { title: "Skills — Beacon", description: "Your skill profile, levels and the next steps to grow each skill.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <SkillsPage />;
}
