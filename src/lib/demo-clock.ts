/**
 * The prototype's fixed "today": Thursday 26 November 2026, 09:00 (Riyadh).
 * Every sample date (tasks, notes, planner, dashboard, notifications) is written relative to this moment,
 * so the pages agree with each other and nothing silently becomes "overdue" as the real calendar moves on.
 * Integration seam: replace `DEMO_NOW` with the real clock when connecting live data.
 */
export const DEMO_NOW_ISO = "2026-11-26T09:00:00";
export const DEMO_NOW = new Date(DEMO_NOW_ISO);
/** Sunday = 0 (the planner week starts on Sunday). Thursday = 4. */
export const DEMO_DAY_INDEX = 4;
const BASE_UTC = Date.UTC(2026, 10, 26);
const DAY_MS = 24 * 60 * 60 * 1000;

/** Local ISO date-time (no zone), `offsetDays` after the demo day. Example: demoDate(2, "09:00") → "2026-11-28T09:00:00". */
export function demoDate(offsetDays: number, time = "09:00"): string {
  const d = new Date(BASE_UTC + offsetDays * DAY_MS);
  return `${d.toISOString().slice(0, 10)}T${time}:00`;
}

/** Whole calendar days from the demo day to `iso` (negative = in the past). */
export function daysFromDemo(iso: string): number {
  const day = iso.slice(0, 10).split("-").map(Number);
  const utc = Date.UTC(day[0] ?? 1970, (day[1] ?? 1) - 1, day[2] ?? 1);
  return Math.round((utc - BASE_UTC) / DAY_MS);
}
