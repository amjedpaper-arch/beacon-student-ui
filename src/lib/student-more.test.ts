import { hoursLeft, roadmapMatchesPath, roadmapFor, roadmaps, stageViews } from "./path-roadmaps";
import { samplePaths } from "./paths";
import { resources, skills, courses } from "./student-demo";
import { buildPlan, findDifficulties, planProgress, sanitizeStepIds } from "./improvement-plan";
import { DEFAULT_WELLBEING, moodTrend, overallStress, sanitizeWellbeing, stressIndicators } from "./wellbeing";
import { addRecent, sanitizeRecent } from "./search-recent";

describe("learning-path roadmaps", () => {
  it("every path has a roadmap with exactly its module count", () => {
    for (const p of samplePaths) expect(roadmapMatchesPath(roadmapFor(p.id)!, p)).toBe(true);
    expect(roadmaps).toHaveLength(samplePaths.length);
  });
  it("links point at real skills and resources", () => {
    for (const r of roadmaps) for (const s of r.stages) {
      s.skills.forEach((id) => expect(skills.some((x) => x.id === id)).toBe(true));
      s.resources.forEach((id) => expect(resources.some((x) => x.id === id)).toBe(true));
    }
  });
  it("stage status follows completed modules", () => {
    const r = roadmapFor("ai-ml")!;
    expect(stageViews(r, 0).map((v) => v.status)).toEqual(["current", "upcoming", "upcoming"]);
    expect(stageViews(r, 3).map((v) => v.status)).toEqual(["done", "current", "upcoming"]);
    expect(stageViews(r, 8).every((v) => v.status === "done" && v.milestoneReached)).toBe(true);
    expect(hoursLeft(r, 8)).toBe(0);
  });
});

describe("improvement plan", () => {
  it("finds the courses below 50% and builds 3 steps each", () => {
    const d = findDifficulties(courses);
    expect(d.map((x) => x.courseId)).toEqual(["cs340", "cs450"]);
    expect(d[0]).toMatchObject({ severity: "high", focusTopicId: "d2" });
    expect(d[1]!.severity).toBe("medium");
    const steps = buildPlan(d);
    expect(steps).toHaveLength(6);
    expect(planProgress(steps, [steps[0]!.id, steps[1]!.id, steps[2]!.id])).toBe(50);
    expect(sanitizeStepIds(["cs340:review", "gone"], steps)).toEqual(["cs340:review"]);
    expect(findDifficulties(courses.map((c) => ({ ...c, progress: 90 })))).toEqual([]);
  });
});

describe("wellbeing", () => {
  it("indicators and overall level for the demo student are explainable", () => {
    const ind = stressIndicators({ moods: [4, 5, 4, 3, 2, 3], dueSoon: 4, overdue: 3, plannedStudyHours: 8, sleepHours: 6.5 });
    expect(ind.map((i) => i.level)).toEqual(["low", "high", "low", "moderate"]);
    expect(overallStress(ind)).toEqual({ level: "moderate", driver: "deadlines" });
  });
  it("calm and overloaded extremes", () => {
    expect(overallStress(stressIndicators({ moods: [5, 5, 4, 5], dueSoon: 0, overdue: 0, plannedStudyHours: 6, sleepHours: 8 }))).toEqual({ level: "low", driver: null });
    expect(overallStress(stressIndicators({ moods: [1, 2, 2], dueSoon: 6, overdue: 4, plannedStudyHours: 24, sleepHours: 4.5 })).level).toBe("high");
    expect(moodTrend([2, 2, 4, 5])).toBe("up");
    expect(moodTrend([5, 4, 2, 2])).toBe("down");
    expect(moodTrend([3, 3])).toBe("steady");
  });
  it("sanitizeWellbeing", () => {
    expect(sanitizeWellbeing(null)).toBe(DEFAULT_WELLBEING);
    expect(sanitizeWellbeing({ today: 9, sleep: 1, selfCare: ["a", 1], journal: [{ id: "x" }] })).toEqual({ today: 0, sleep: 6.5, selfCare: ["a"], journal: [] });
  });
});

describe("recent searches", () => {
  it("newest first, de-duplicated, capped, ignores tiny queries", () => {
    let l: string[] = [];
    for (const q of ["sql", "react", "SQL", "a", "cv", "notes", "plan", "quiz"]) l = addRecent(l, q);
    expect(l).toEqual(["quiz", "plan", "notes", "cv", "SQL"]);
    expect(sanitizeRecent([1, "ok", " "])).toEqual(["ok"]);
  });
});
