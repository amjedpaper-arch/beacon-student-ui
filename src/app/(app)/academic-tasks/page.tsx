import type { Metadata } from "next";
import { AcademicTasksPage } from "@/views/academic-tasks";

export const metadata: Metadata = {
  title: "Academic Tasks — Beacon",
  description: "Turn your academic goals into clear, actionable tasks with due dates, effort and progress.",
  openGraph: { title: "Academic Tasks — Beacon", description: "Plan, track and finish assignments, quizzes and projects in Beacon.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <AcademicTasksPage />;
}
