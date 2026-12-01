import type { Metadata } from "next";
import { LearningPathsPage } from "@/views/learning-paths";

export const metadata: Metadata = {
  title: "Learning Paths — Beacon",
  description: "Structured learning journeys to build in-demand skills, step by step from beginner to advanced.",
  openGraph: { title: "Learning Paths — Beacon", description: "Follow AI, web, cybersecurity, data, cloud and mobile learning paths and track your progress in Beacon.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <LearningPathsPage />;
}
