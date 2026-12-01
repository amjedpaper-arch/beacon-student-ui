import type { Metadata } from "next";
import { RecsPage } from "@/views/recommendations";

export const metadata: Metadata = {
  title: "For You — Beacon",
  description: "Suggested courses, skills, resources and roles.",
  openGraph: { title: "For You — Beacon", description: "Suggested courses, skills, resources and roles.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <RecsPage />;
}
