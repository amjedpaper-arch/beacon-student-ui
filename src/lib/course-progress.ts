import type { Course, Topic } from "./student-demo";

/**
 * Course progress for the prototype (pure).
 * The fixture's `progress` is the baseline; every topic the student completes in this demo session
 * moves the course from that baseline toward 100%, so Courses, Course detail and the Dashboard agree.
 */
export const EMPTY_DONE_TOPICS: string[] = [];

/** Keeps only known, unique topic ids that were not already finished in the fixture. */
export function sanitizeDoneTopics(v: unknown, courses: Course[]): string[] {
  if (!Array.isArray(v)) return EMPTY_DONE_TOPICS;
  const open = new Set(courses.filter((c) => c.status === "active").flatMap((c) => c.topics.filter((t) => t.status !== "done").map((t) => t.id)));
  const out = v.filter((x): x is string => typeof x === "string" && open.has(x)).filter((x, i, a) => a.indexOf(x) === i);
  return out.length === 0 ? EMPTY_DONE_TOPICS : out;
}

/** Applies completed topic ids in course order: a finished topic unlocks the next unfinished one as "current". */
export function applyDoneTopics(topics: Topic[], doneIds: string[]): Topic[] {
  const out = topics.map((t) => ({ ...t }));
  out.forEach((t, i) => {
    if (!doneIds.includes(t.id) || t.status === "done") return;
    t.status = "done";
    const next = out[i + 1];
    if (next && next.status !== "done") next.status = "current";
  });
  return out;
}

export function courseProgress(course: Course, doneIds: string[]): number {
  if (course.status !== "active") return course.progress;
  const remaining = course.topics.filter((t) => t.status !== "done");
  if (remaining.length === 0) return 100;
  const finished = remaining.filter((t) => doneIds.includes(t.id)).length;
  return Math.min(100, Math.round(course.progress + ((100 - course.progress) * finished) / remaining.length));
}
