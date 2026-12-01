import type { Metadata } from "next";
import { EditorPage } from "@/views/cv-builder.editor";

export const metadata: Metadata = {
  title: "Editor — Beacon CV Builder",
  description: "Edit your CV step by step with a live A4 preview.",
  openGraph: { title: "Editor — Beacon CV Builder", description: "Edit your CV step by step with a live A4 preview.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function Page() {
  return <EditorPage />;
}
