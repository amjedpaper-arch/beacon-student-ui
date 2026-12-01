import type { Metadata } from "next";
import { PlannerPage } from "@/views/planner";

export const metadata: Metadata = {
  title: "Weekly Planner — Beacon",
  description: "Plan study sessions around classes and due dates, week by week.",
  openGraph: { title: "Weekly Planner — Beacon", description: "Plan study sessions around classes and due dates, week by week.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <PlannerPage />;
}
