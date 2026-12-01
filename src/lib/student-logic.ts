/** Pure rules behind the student prototype pages (kept separate so they can be tested). */

export type ProfileFields = { name: string; email: string; program: string; bio: string; interests: string[]; goal: string; photo: boolean };

/** Profile completion: each of the seven parts counts equally; a part counts once it has content. */
export function profileCompletion(p: ProfileFields): number {
  const parts = [p.name.trim(), p.email.trim(), p.program.trim(), p.bio.trim(), p.interests.length > 0, p.goal.trim(), p.photo];
  const done = parts.filter(Boolean).length;
  return Math.round((done / parts.length) * 100);
}

export const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

/** Share of the way from the current level's start to the next level, 0–100. Levels are every 1000 points. */
export function levelProgress(points: number, nextLevelAt: number, step = 1000): number {
  const start = nextLevelAt - step;
  return Math.max(0, Math.min(100, Math.round(((points - start) / step) * 100)));
}

/** Average mood (1–5), rounded to one decimal; 0 when there are no check-ins. */
export function averageMood(moods: number[]): number {
  if (moods.length === 0) return 0;
  return Math.round((moods.reduce((a, b) => a + b, 0) / moods.length) * 10) / 10;
}

export type AssistantTopic = "crisis" | "stress" | "sleep" | "focus" | "lonely" | "general";

/** Picks the pre-written reply topic for the wellbeing assistant. Crisis words always win so the student is pointed to real people. */
export function assistantTopic(message: string): AssistantTopic {
  const m = message.toLowerCase();
  const has = (words: string[]) => words.some((w) => m.includes(w));
  if (has(["hurt myself", "suicide", "kill myself", "end my life", "انتحار", "أؤذي نفسي", "إيذاء نفسي"])) return "crisis";
  if (has(["stress", "anxious", "anxiety", "exam", "overwhelm", "قلق", "توتر", "ضغط", "اختبار"])) return "stress";
  if (has(["sleep", "tired", "insomnia", "نوم", "تعب", "أرق"])) return "sleep";
  if (has(["focus", "procrastinat", "distract", "تركيز", "تسويف", "تشتت"])) return "focus";
  if (has(["lonely", "alone", "homesick", "وحدة", "وحيد"])) return "lonely";
  return "general";
}
