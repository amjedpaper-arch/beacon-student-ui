/** Wellbeing rules (pure). A simple, transparent estimate for the prototype — NOT a clinical or diagnostic tool. */
export type StressLevel = "low" | "moderate" | "high";
export type IndicatorId = "mood" | "deadlines" | "workload" | "sleep";
export type StressIndicator = { id: IndicatorId; level: StressLevel; /** short value to display, e.g. "3.6/5" */ value: string };

export type StressInputs = {
  /** Recent daily moods, 1–5 (empty = no check-ins yet). */
  moods: number[];
  /** Unfinished tasks due within the next 7 days. */
  dueSoon: number;
  overdue: number;
  /** Study hours planned for this week. */
  plannedStudyHours: number;
  /** Hours slept last night (self-reported). */
  sleepHours: number;
};

const SCORE: Record<StressLevel, number> = { low: 0, moderate: 1, high: 2 };

export function moodTrend(moods: number[]): "up" | "down" | "steady" {
  if (moods.length < 4) return "steady";
  const half = Math.floor(moods.length / 2);
  const avg = (a: number[]) => a.reduce((x, y) => x + y, 0) / a.length;
  const diff = avg(moods.slice(-half)) - avg(moods.slice(0, half));
  return diff >= 0.5 ? "up" : diff <= -0.5 ? "down" : "steady";
}

export function stressIndicators(i: StressInputs): StressIndicator[] {
  const avgMood = i.moods.length === 0 ? 0 : i.moods.reduce((a, b) => a + b, 0) / i.moods.length;
  const moodLevel: StressLevel = i.moods.length === 0 ? "moderate" : avgMood >= 3.5 ? "low" : avgMood >= 2.5 ? "moderate" : "high";
  const pressure = i.dueSoon + i.overdue * 2;
  const deadlineLevel: StressLevel = pressure >= 6 ? "high" : pressure >= 2 ? "moderate" : "low";
  const workloadLevel: StressLevel = i.plannedStudyHours > 20 ? "high" : i.plannedStudyHours > 12 ? "moderate" : "low";
  const sleepLevel: StressLevel = i.sleepHours < 6 ? "high" : i.sleepHours < 7 ? "moderate" : "low";
  return [
    { id: "mood", level: moodLevel, value: i.moods.length === 0 ? "—" : `${Math.round(avgMood * 10) / 10}/5` },
    { id: "deadlines", level: deadlineLevel, value: `${i.dueSoon + i.overdue}` },
    { id: "workload", level: workloadLevel, value: `${i.plannedStudyHours}h` },
    { id: "sleep", level: sleepLevel, value: `${i.sleepHours}h` },
  ];
}

/** Overall level from the average indicator score; `driver` is the indicator that pushes it up the most (null when everything is low). */
export function overallStress(list: StressIndicator[]): { level: StressLevel; driver: IndicatorId | null } {
  if (list.length === 0) return { level: "low", driver: null };
  const avg = list.reduce((n, x) => n + SCORE[x.level], 0) / list.length;
  const level: StressLevel = avg >= 1.4 ? "high" : avg >= 0.6 ? "moderate" : "low";
  const worst = [...list].sort((a, b) => SCORE[b.level] - SCORE[a.level])[0];
  return { level, driver: worst && worst.level !== "low" ? worst.id : null };
}

export type JournalEntry = { id: string; text: string; mood: number; /** ISO date-time */ at: string };
export type WellbeingState = { today: number; sleep: number; selfCare: string[]; journal: JournalEntry[] };
export const DEFAULT_WELLBEING: WellbeingState = { today: 0, sleep: 6.5, selfCare: [], journal: [] };

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export function sanitizeWellbeing(v: unknown): WellbeingState {
  if (!isRecord(v)) return DEFAULT_WELLBEING;
  const today = v["today"];
  const sleep = v["sleep"];
  const selfCare = v["selfCare"];
  const journal = v["journal"];
  return {
    today: typeof today === "number" && Number.isInteger(today) && today >= 0 && today <= 5 ? today : 0,
    sleep: typeof sleep === "number" && sleep >= 3 && sleep <= 12 ? sleep : DEFAULT_WELLBEING.sleep,
    selfCare: Array.isArray(selfCare) ? selfCare.filter((x): x is string => typeof x === "string") : [],
    journal: Array.isArray(journal)
      ? journal.filter((e): e is JournalEntry => isRecord(e) && typeof e["id"] === "string" && typeof e["text"] === "string" && typeof e["mood"] === "number" && typeof e["at"] === "string")
      : [],
  };
}
