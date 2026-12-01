import type { Metadata } from "next";
import { ProjectsPage } from "@/views/projects";

export const metadata: Metadata = {
  title: "Projects — Beacon",
  description: "Plan, build and showcase real projects, track progress, and mark the ones ready for your portfolio.",
  openGraph: { title: "Projects — Beacon", description: "Track personal, team and course projects and build a strong portfolio in Beacon.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <ProjectsPage />;
}
