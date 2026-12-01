import type { Metadata } from "next";
import { CvHome } from "@/views/cv-builder.index";

export const metadata: Metadata = {
  title: "Overview — Beacon CV Builder",
  description: "Your CV workspace: resumes, featured templates, progress and tips.",
  openGraph: { title: "Overview — Beacon CV Builder", description: "Your CV workspace: resumes, featured templates, progress and tips.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <CvHome />;
}
