import type { AcademicTask } from "./tasks";
import type { Session } from "./student-demo";

/** Pure rules behind the Weekly Planner (no UI, no storage) so they can be tested and later swapped for a real service. */

export const toMin = (t: string): number => {
  const [h, m] = t.split(":").map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
};

export const durationMin = (s: Pick<Session, "start" | "end">): number => Math.max(0, toMin(s.end) - toMin(s.start));

const overlaps = (a: Session, b: Session) => a.day === b.day && a.kind !== "due" && b.kind !== "due" && toMin(a.start) < toMin(b.end) && toMin(b.start) < toMin(a.end);

/** Ids of every session that overlaps another one on the same day (due dates never conflict). */
export function conflictIds(list: Session[]): Set<string> {
  const out = new Set<string>();
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length; j++) {
      const a = list[i]!;
      const b = list[j]!;
      if (overlaps(a, b)) {
        out.add(a.id);
        out.add(b.id);
      }
    }
  }
  return out;
}

/** First existing item that a new time slot would overlap, if any. */
export function findClash(list: Session[], slot: Pick<Session, "day" | "start" | "end">): Session | undefined {
  return list.find((s) => overlaps({ ...slot, id: "?", title: s.title, course: "", kind: "session" }, s));
}

/** Weeks the student can look at: -1 last week, 0 this week, 1 next week. */
export type WeekOffset = -1 | 0 | 1;
/** Everything the planner stores: items per week. Classes repeat every week, so they live only in `weeks[0]`. */
export type PlannerState = { weeks: Record<string, Session[]> };

export const weekKey = (w: number): string => String(w);

/** What a given week shows: its own items plus the weekly classes. */
export function sessionsForWeek(state: PlannerState, week: number): Session[] {
  const own = state.weeks[weekKey(week)] ?? [];
  if (week === 0) return own;
  const classes = (state.weeks["0"] ?? []).filter((s) => s.kind === "class");
  return [...classes, ...own.filter((s) => s.kind !== "class")];
}

/** Study sessions of this week that were not finished (candidates to carry forward). */
export const unfinished = (list: Session[]): Session[] => list.filter((s) => s.kind === "session" && !s.done);

/**
 * Copies unfinished study sessions into `to`, skipping any that already exist there (same title, day and start).
 * Returns the new state and how many were really added, so the message never claims more than happened.
 */
export function carryForward(state: PlannerState, from: number, to: number): { state: PlannerState; moved: number } {
  const source = unfinished(sessionsForWeek(state, from));
  const target = state.weeks[weekKey(to)] ?? [];
  const fresh = source.filter((s) => !target.some((t) => t.title.en === s.title.en && t.day === s.day && t.start === s.start));
  const copies: Session[] = fresh.map((s, i) => ({
    id: `cf-${to}-${s.id}-${i}`, day: s.day, start: s.start, end: s.end, title: s.title, course: s.course, kind: s.kind,
    ...(s.taskId ? { taskId: s.taskId } : {}),
  }));
  return { state: { weeks: { ...state.weeks, [weekKey(to)]: [...target, ...copies] } }, moved: copies.length };
}

export function addSession(state: PlannerState, week: number, session: Session): PlannerState {
  return { weeks: { ...state.weeks, [weekKey(week)]: [...(state.weeks[weekKey(week)] ?? []), session] } };
}

export function updateSession(state: PlannerState, id: string, patch: Partial<Session>): PlannerState {
  const weeks: Record<string, Session[]> = {};
  for (const [k, list] of Object.entries(state.weeks)) weeks[k] = list.map((s) => (s.id === id ? { ...s, ...patch } : s));
  return { weeks };
}

/** Replaces a whole session (used by the edit form, which may also drop the task link). */
export function replaceSession(state: PlannerState, session: Session): PlannerState {
  const weeks: Record<string, Session[]> = {};
  for (const [k, list] of Object.entries(state.weeks)) weeks[k] = list.map((s) => (s.id === session.id ? session : s));
  return { weeks };
}

export function removeSession(state: PlannerState, id: string): PlannerState {
  const weeks: Record<string, Session[]> = {};
  for (const [k, list] of Object.entries(state.weeks)) weeks[k] = list.filter((s) => s.id !== id);
  return { weeks };
}

export const findSession = (state: PlannerState, id: string): Session | undefined => Object.values(state.weeks).flat().find((s) => s.id === id);

/** Planned and finished study hours for a week's study sessions. */
export function studyHours(list: Session[]): { planned: number; done: number } {
  const sessions = list.filter((s) => s.kind === "session");
  const hours = (l: Session[]) => Math.round((l.reduce((n, s) => n + durationMin(s), 0) / 60) * 10) / 10;
  return { planned: hours(sessions), done: hours(sessions.filter((s) => s.done)) };
}

/**
 * Finishing (or un-finishing) a study session that is linked to a task adds (or removes) its time on that task.
 * Progress follows the logged time but never reaches 100% by itself: completing the task stays a deliberate action.
 */
export function applySessionToTask(task: AcademicTask, minutes: number, finished: boolean): AcademicTask {
  const actualMinutes = Math.max(0, task.actualMinutes + (finished ? minutes : -minutes));
  if (task.status === "Completed") return { ...task, actualMinutes };
  const byTime = task.estimatedMinutes > 0 ? Math.round((actualMinutes / task.estimatedMinutes) * 100) : task.progress;
  const progress = finished ? Math.min(95, Math.max(task.progress, byTime)) : Math.max(0, Math.min(task.progress, byTime));
  const status = progress > 0 || actualMinutes > 0 ? (task.status === "Not started" ? "In progress" : task.status) : "Not started";
  return { ...task, actualMinutes, progress, status };
}

/** Accepts anything read back from storage and keeps only well-formed sessions. */
export function sanitizePlanner(v: unknown, fallback: PlannerState): PlannerState {
  if (typeof v !== "object" || v === null || Array.isArray(v)) return fallback;
  const raw = (v as { weeks?: unknown }).weeks;
  if (typeof raw !== "object" || raw === null) return fallback;
  const weeks: Record<string, Session[]> = {};
  for (const [k, list] of Object.entries(raw as Record<string, unknown>)) {
    if (!["-1", "0", "1"].includes(k) || !Array.isArray(list)) continue;
    weeks[k] = list.filter(isSession);
  }
  return weeks["0"] ? { weeks: { ...fallback.weeks, ...weeks } } : fallback;
}

const TIME = /^([01]\d|2[0-3]):[0-5]\d$/;
function isSession(s: unknown): s is Session {
  if (typeof s !== "object" || s === null) return false;
  const o = s as Record<string, unknown>;
  const title = o["title"] as Record<string, unknown> | undefined;
  const day = o["day"];
  const start = o["start"];
  const end = o["end"];
  return (
    typeof o["id"] === "string" && typeof day === "number" && Number.isInteger(day) && day >= 0 && day <= 6 &&
    typeof start === "string" && TIME.test(start) && typeof end === "string" && TIME.test(end) &&
    typeof o["course"] === "string" && (o["kind"] === "session" || o["kind"] === "class" || o["kind"] === "due") &&
    !!title && typeof title["en"] === "string" && typeof title["ar"] === "string" &&
    (o["taskId"] === undefined || typeof o["taskId"] === "string")
  );
}

/** Number of overlapping pairs (what the "Conflicts" counter shows). */
export function conflictPairs(list: Session[]): number {
  let n = 0;
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) if (overlaps(list[i]!, list[j]!)) n++;
  return n;
}

/**
 * First free slot of `minutes` in the evening study window (16:00–21:00, every 15 minutes) on one of `days`.
 * Used by "Add to planner" buttons so a suggestion never lands on top of an existing item.
 */
export function suggestSlot(list: Session[], minutes: number, days: number[]): { day: number; start: string; end: string } | null {
  const fmt = (n: number) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
  for (const day of days) {
    for (let start = 16 * 60; start + minutes <= 21 * 60; start += 15) {
      const slot = { day, start: fmt(start), end: fmt(start + minutes) };
      if (!findClash(list, slot)) return slot;
    }
  }
  return null;
}
