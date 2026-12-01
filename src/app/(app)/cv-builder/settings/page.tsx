import type { Metadata } from "next";
import { Settings } from "@/views/cv-builder.settings";

export const metadata: Metadata = {
  title: "Appearance — Beacon CV Builder",
  description: "CV language, sections, photo and layout options.",
  openGraph: { title: "Appearance — Beacon CV Builder", description: "CV language, sections, photo and layout options.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <Settings />;
}
