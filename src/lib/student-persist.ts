import type { Challenge, Skill } from "./student-demo";

/** Pure helpers that merge saved progress into the demo seed data (kept separate so they are easy to test). */

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

/* ---------- skills ---------- */
export type SkillLevels = Record<string, number>;
export const EMPTY_SKILL_LEVELS: SkillLevels = {};

export function sanitizeSkillLevels(v: unknown): SkillLevels {
  if (!isRecord(v)) return EMPTY_SKILL_LEVELS;
  const out: SkillLevels = {};
  for (const [id, n] of Object.entries(v)) {
    if (typeof n === "number" && Number.isInteger(n) && n >= 1 && n <= 5) out[id] = n;
  }
  return out;
}

export function applySkillLevels(base: Skill[], levels: SkillLevels): Skill[] {
  return base.map((s) => (levels[s.id] ? { ...s, level: levels[s.id]! } : s));
}

/* ---------- challenges ---------- */
export type ChallengeStatus = Challenge["status"];
export type ChallengeProgress = Record<string, { status: ChallengeStatus; progress: number }>;
export const EMPTY_CHALLENGE_PROGRESS: ChallengeProgress = {};
const STATUSES: ChallengeStatus[] = ["active", "completed", "available"];

export function sanitizeChallengeProgress(v: unknown): ChallengeProgress {
  if (!isRecord(v)) return EMPTY_CHALLENGE_PROGRESS;
  const out: ChallengeProgress = {};
  for (const [id, e] of Object.entries(v)) {
    if (!isRecord(e)) continue;
    const { status, progress } = e;
    if (STATUSES.includes(status as ChallengeStatus) && typeof progress === "number" && Number.isFinite(progress) && progress >= 0) {
      out[id] = { status: status as ChallengeStatus, progress: Math.floor(progress) };
    }
  }
  return out;
}

const COMPLETED_LABEL = { en: "Completed", ar: "مكتمل" };

export function applyChallengeProgress(seed: Challenge[], saved: ChallengeProgress): Challenge[] {
  return seed.map((c) => {
    const s = saved[c.id];
    if (!s) return c;
    const progress = Math.min(c.goal, s.progress);
    const status: ChallengeStatus = progress >= c.goal ? "completed" : s.status === "completed" ? "active" : s.status;
    return { ...c, status, progress, endsIn: status === "completed" ? COMPLETED_LABEL : c.endsIn };
  });
}

/** Points = starting points + rewards of challenges finished since the seed data was written. */
export function earnedPoints(basePoints: number, seed: Challenge[], current: Challenge[]): number {
  const wasDone = new Set(seed.filter((c) => c.status === "completed").map((c) => c.id));
  return current.reduce((sum, c) => (c.status === "completed" && !wasDone.has(c.id) ? sum + c.points : sum), basePoints);
}

/** Reduce a challenge list to what needs saving (only entries that differ from the seed). */
export function diffChallengeProgress(seed: Challenge[], current: Challenge[]): ChallengeProgress {
  const out: ChallengeProgress = {};
  for (const c of current) {
    const base = seed.find((s) => s.id === c.id);
    if (base && (base.status !== c.status || base.progress !== c.progress)) out[c.id] = { status: c.status, progress: c.progress };
  }
  return out;
}

/* ---------- career preferences ---------- */
export type CareerPrefs = { goal: string; pace: "steady" | "fast" };
export const DEFAULT_CAREER_PREFS: CareerPrefs = { goal: "ml-eng", pace: "steady" };

export function sanitizeCareerPrefs(v: unknown, roleIds: string[]): CareerPrefs {
  if (!isRecord(v)) return DEFAULT_CAREER_PREFS;
  const rawGoal = v["goal"];
  const goal = typeof rawGoal === "string" && roleIds.includes(rawGoal) ? rawGoal : DEFAULT_CAREER_PREFS.goal;
  const pace = v["pace"] === "fast" ? "fast" : "steady";
  return { goal, pace };
}
