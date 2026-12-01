import type { Metadata } from "next";
import { WellbeingPage } from "@/views/wellbeing";

export const metadata: Metadata = {
  title: "Wellbeing — Beacon",
  description: "Mood check-ins, a reflection journal and self-care activities.",
  openGraph: { title: "Wellbeing — Beacon", description: "Mood check-ins, a reflection journal and self-care activities.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <WellbeingPage />;
}
