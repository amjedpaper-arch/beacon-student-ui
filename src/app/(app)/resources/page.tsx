import type { Metadata } from "next";
import { ResourcesPage } from "@/views/resources";

export const metadata: Metadata = {
  title: "Learning Resources — Beacon",
  description: "Videos, articles, books and courses matched to your skills.",
  openGraph: { title: "Learning Resources — Beacon", description: "Videos, articles, books and courses matched to your skills.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <ResourcesPage />;
}
