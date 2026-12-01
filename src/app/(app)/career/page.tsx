import type { Metadata } from "next";
import { CareerPage } from "@/views/career";

export const metadata: Metadata = {
  title: "Career Journey — Beacon",
  description: "Explore roles, see your skill gaps and follow a roadmap to your first job.",
  openGraph: { title: "Career Journey — Beacon", description: "Explore roles, see your skill gaps and follow a roadmap to your first job.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <CareerPage />;
}
