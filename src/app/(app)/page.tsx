import type { Metadata } from "next";
import { Dashboard } from "@/views/index";

export const metadata: Metadata = {
  title: "Dashboard — Beacon Student Hub",
  description: "Your Beacon study space: tasks, GPA, semester progress and weekly learning activity.",
  openGraph: { title: "Dashboard — Beacon Student Hub", description: "Track your study progress and stay on top of your academic journey with Beacon.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <Dashboard />;
}
