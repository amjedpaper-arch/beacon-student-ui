import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseDetail } from "@/views/courses.courseId";
import { courseById } from "@/lib/student-demo";

type Props = { params: Promise<{ courseId: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { courseId } = await params;
  const c = courseById(courseId);
  const title = c ? `${c.code} ${c.name.en} — Beacon` : "Course — Beacon";
  const description = c ? c.description.en : "Course workspace";
  return { title, description, openGraph: { title, description, type: "website" }, twitter: { card: "summary_large_image" } };
}

export default async function Page({ params }: Props) {
  const { courseId } = await params;
  if (!courseById(courseId)) notFound();
  return <CourseDetail />;
}
