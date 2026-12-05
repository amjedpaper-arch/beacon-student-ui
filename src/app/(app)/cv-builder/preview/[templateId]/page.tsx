import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PreviewPage } from "@/views/cv-builder.preview.templateId";
import { cvTemplates } from "@/lib/cv";

type Props = { params: Promise<{ templateId: string }> };

// Emit previews for the template records defined by the prototype data.
export function generateStaticParams() {
  return cvTemplates.map(({ id }) => ({ templateId: id }));
}

// Template IDs not present in the generated export are not valid static routes.
export const dynamicParams = false;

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
