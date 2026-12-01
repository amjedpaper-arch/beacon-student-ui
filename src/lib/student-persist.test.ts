import { challenges, skills } from "./student-demo";
import {
  applyChallengeProgress,
  applySkillLevels,
  diffChallengeProgress,
  earnedPoints,
  sanitizeCareerPrefs,
  sanitizeChallengeProgress,
  sanitizeSkillLevels,
} from "./student-persist";

describe("skill levels", () => {
  it("keeps only whole levels 1-5 and ignores junk", () => {
    expect(sanitizeSkillLevels({ sql: 4, ml: 9, react: 2.5, algo: "3", cloud: 0 })).toEqual({ sql: 4 });
    expect(sanitizeSkillLevels(null)).toEqual({});
    expect(sanitizeSkillLevels([1, 2])).toEqual({});
  });
  it("overrides only the saved skills", () => {
    const out = applySkillLevels(skills, { sql: 5 });
    expect(out.find((s) => s.id === "sql")!.level).toBe(5);
    expect(out.find((s) => s.id === "python")!.level).toBe(skills.find((s) => s.id === "python")!.level);
  });
});

describe("challenges", () => {
  it("drops malformed entries", () => {
    expect(sanitizeChallengeProgress({ ch1: { status: "active", progress: 4 }, ch2: { status: "nope", progress: 1 }, ch3: { status: "active", progress: -1 }, ch4: 7 })).toEqual({ ch1: { status: "active", progress: 4 } });
  });
  it("never exceeds the goal and marks finished challenges completed", () => {
    const out = applyChallengeProgress(challenges, { ch1: { status: "active", progress: 99 } });
    const ch1 = out.find((c) => c.id === "ch1")!;
    expect(ch1.progress).toBe(5);
    expect(ch1.status).toBe("completed");
    expect(ch1.endsIn.en).toBe("Completed");
  });
  it("adds points only for challenges finished after the seed", () => {
    const base = 2480;
    expect(earnedPoints(base, challenges, challenges)).toBe(base);
    const done = applyChallengeProgress(challenges, { ch1: { status: "completed", progress: 5 } });
    expect(earnedPoints(base, challenges, done)).toBe(base + 150);
  });
  it("saves only what differs from the seed", () => {
    const changed = challenges.map((c) => (c.id === "ch2" ? { ...c, progress: 2 } : c));
    expect(diffChallengeProgress(challenges, changed)).toEqual({ ch2: { status: "active", progress: 2 } });
    expect(diffChallengeProgress(challenges, challenges)).toEqual({});
  });
});

describe("career prefs", () => {
  const ids = ["ml-eng", "data-analyst"];
  it("falls back to defaults for unknown roles or paces", () => {
    expect(sanitizeCareerPrefs({ goal: "astronaut", pace: "warp" }, ids)).toEqual({ goal: "ml-eng", pace: "steady" });
  });
  it("accepts a valid saved choice", () => {
    expect(sanitizeCareerPrefs({ goal: "data-analyst", pace: "fast" }, ids)).toEqual({ goal: "data-analyst", pace: "fast" });
  });
});
