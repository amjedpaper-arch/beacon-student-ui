import type { Metadata } from "next";
import { PrivateNotesPage } from "@/views/private-notes";

export const metadata: Metadata = {
  title: "Private Notes — Beacon",
  description: "Capture ideas, lecture summaries, project ideas and personal thoughts in a private, searchable space.",
  openGraph: { title: "Private Notes — Beacon", description: "Your private study notes, lecture summaries and ideas in Beacon.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <PrivateNotesPage />;
}
