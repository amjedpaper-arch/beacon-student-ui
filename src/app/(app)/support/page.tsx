import type { Metadata } from "next";
import { SupportPage } from "@/views/support";

export const metadata: Metadata = {
  title: "Study Support — Beacon",
  description: "Help categories, performance insights, study-plan ideas and a practice tutor chat.",
  openGraph: { title: "Study Support — Beacon", description: "Help categories, performance insights, study-plan ideas and a practice tutor chat.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <SupportPage />;
}
