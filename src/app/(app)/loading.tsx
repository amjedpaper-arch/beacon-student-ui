import { PageSkeleton } from "@/components/student/states";

/** Shown inside the persistent shell (header/sidebar stay put) while a student page streams in. */
export default function Loading() {
  return <PageSkeleton />;
}
