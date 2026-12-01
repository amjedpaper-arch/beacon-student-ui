/** Academic-support rules (pure): spot courses that need attention and turn them into a short improvement plan. */
export type CourseLike = { id: string; code: string; status: "active" | "completed" | "available"; progress: number; topics: { id: string; status: "done" | "current" | "locked" | "todo" }[] };

export type Difficulty = { courseId: string; progress: number; severity: "high" | "medium"; focusTopicId: string | null };

/** Active courses below the threshold (default 50%), most behind first. */
export function findDifficulties(courses: CourseLike[], threshold = 50): Difficulty[] {
  return courses
    .filter((c) => c.status === "active" && c.progress < threshold)
    .sort((a, b) => a.progress - b.progress)
    .map((c) => ({
      courseId: c.id,
      progress: c.progress,
      severity: c.progress < 40 ? "high" : "medium",
      focusTopicId: (c.topics.find((t) => t.status === "current") ?? c.topics.find((t) => t.status === "todo"))?.id ?? null,
    }));
}

export type StepKind = "review" | "practice" | "help";
export type PlanStep = { id: string; courseId: string; kind: StepKind; minutes: number; topicId: string | null };

const STEP_MINUTES: Record<StepKind, number> = { review: 45, practice: 30, help: 15 };

/** Three small steps per difficult course: review the current topic, practise, then ask a person. */
export function buildPlan(difficulties: Difficulty[]): PlanStep[] {
  return difficulties.flatMap((d) =>
    (["review", "practice", "help"] as const).map((kind) => ({ id: `${d.courseId}:${kind}`, courseId: d.courseId, kind, minutes: STEP_MINUTES[kind], topicId: d.focusTopicId })),
  );
}

export const planProgress = (steps: PlanStep[], doneIds: string[]): number =>
  steps.length === 0 ? 0 : Math.round((steps.filter((s) => doneIds.includes(s.id)).length / steps.length) * 100);

export const EMPTY_STEP_IDS: string[] = [];

/** Keeps only step ids that still exist in the current plan. */
export function sanitizeStepIds(v: unknown, steps: PlanStep[]): string[] {
  if (!Array.isArray(v)) return EMPTY_STEP_IDS;
  const valid = steps.map((s) => s.id);
  const out = v.filter((x): x is string => typeof x === "string" && valid.includes(x));
  return out.length === 0 ? EMPTY_STEP_IDS : out.filter((x, i, a) => a.indexOf(x) === i);
}
