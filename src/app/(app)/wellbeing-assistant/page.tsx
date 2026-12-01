import type { Metadata } from "next";
import { AssistantPage } from "@/views/wellbeing-assistant";

export const metadata: Metadata = {
  title: "Wellbeing Assistant — Beacon",
  description: "A supportive practice chat with guided self-care steps.",
  openGraph: { title: "Wellbeing Assistant — Beacon", description: "A supportive practice chat with guided self-care steps.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <AssistantPage />;
}
