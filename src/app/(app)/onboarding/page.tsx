import type { Metadata } from "next";
import { OnboardingPage } from "@/views/onboarding";

export const metadata: Metadata = {
  title: "Welcome — Beacon",
  description: "A short welcome to set up your Beacon student space.",
  openGraph: { title: "Welcome — Beacon", description: "A short welcome to set up your Beacon student space.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <OnboardingPage />;
}
