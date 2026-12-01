import type { Metadata } from "next";
import { Resumes } from "@/views/cv-builder.resumes";

export const metadata: Metadata = {
  title: "My resumes — Beacon CV Builder",
  description: "Manage your CV versions.",
  openGraph: { title: "My resumes — Beacon CV Builder", description: "Manage your CV versions.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <Resumes />;
}
