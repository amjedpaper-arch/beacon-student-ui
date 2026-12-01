import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewPage } from "@/views/cv-builder.preview.templateId";
import { cvTemplates } from "@/lib/cv";

type Props = { params: Promise<{ templateId: string }> };

export const metadata: Metadata = {
  title: "Template preview — Beacon CV Builder",
  description: "Full-size A4 preview of a CV template.",
  openGraph: { title: "Template preview — Beacon CV Builder", description: "Full-size A4 preview of a CV template.", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default async function Page({ params }: Props) {
  const { templateId } = await params;
  if (!cvTemplates.some((t) => t.id === templateId)) notFound();
  return <PreviewPage />;
}
