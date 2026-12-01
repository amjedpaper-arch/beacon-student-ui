/** Recent searches (pure): newest first, no duplicates (case-insensitive), capped. */
export const MAX_RECENT = 5;
export const EMPTY_RECENT: string[] = [];

export function addRecent(list: string[], query: string, max = MAX_RECENT): string[] {
  const q = query.trim();
  if (q.length < 2) return list;
  return [q, ...list.filter((x) => x.toLocaleLowerCase() !== q.toLocaleLowerCase())].slice(0, max);
}

export function sanitizeRecent(v: unknown): string[] {
  if (!Array.isArray(v)) return EMPTY_RECENT;
  const out = v.filter((x): x is string => typeof x === "string" && x.trim().length >= 2).slice(0, MAX_RECENT);
  return out.length === 0 ? EMPTY_RECENT : out;
}

/** Suggested searches shown when nothing has been typed yet (English and Arabic wording both match the sample data). */
export const SEARCH_SUGGESTIONS: { en: string; ar: string }[] = [
  { en: "Database quiz", ar: "قواعد البيانات" },
  { en: "Capstone", ar: "مشروع التخرج" },
  { en: "Planner", ar: "المخطط" },
  { en: "CV", ar: "السيرة" },
  { en: "Wellbeing", ar: "العافية" },
];
