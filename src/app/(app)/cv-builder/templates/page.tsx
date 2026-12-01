import type { Metadata } from "next";
import { Gallery } from "@/views/cv-builder.templates";

export const metadata: Metadata = {
  title: "Templates — Beacon CV Builder",
  description: "Browse all eight Beacon CV templates.",
  openGraph: { title: "Templates — Beacon CV Builder", description: "Browse all eight Beacon CV templates.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <Gallery />;
}
