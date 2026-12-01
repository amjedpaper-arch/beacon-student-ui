import type { Metadata } from "next";
import { CoursesPage } from "@/views/courses.index";

export const metadata: Metadata = {
  title: "My Courses — Beacon",
  description: "Your enrolled courses, progress and topics, plus courses you can join next term.",
  openGraph: { title: "My Courses — Beacon", description: "Your enrolled courses, progress and topics, plus courses you can join next term.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <CoursesPage />;
}
