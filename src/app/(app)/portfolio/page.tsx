import type { Metadata } from "next";
import { PortfolioPage } from "@/views/portfolio";

export const metadata: Metadata = {
  title: "Portfolio — Beacon",
  description: "Showcase your best projects, skills and achievements in one shareable page.",
  openGraph: { title: "Portfolio — Beacon", description: "Showcase your best projects, skills and achievements in one shareable page.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <PortfolioPage />;
}
