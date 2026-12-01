import { addSession, applySessionToTask, carryForward, conflictIds, conflictPairs, durationMin, findClash, removeSession, sanitizePlanner, sessionsForWeek, studyHours, suggestSlot, unfinished, updateSession } from "./planner";
import { plannerSeed } from "./planner-demo";
import { sampleTasks } from "./tasks";
import { weekSessions } from "./student-demo";

describe("planner", () => {
  it("flags both overlapping items, never due dates", () => {
    expect([...conflictIds(weekSessions)].sort()).toEqual(["s6", "s7"]);
    expect(conflictPairs(weekSessions)).toBe(1);
  });
  it("seed: last, this and next week; classes repeat", () => {
    expect(sessionsForWeek(plannerSeed, 1).filter((s) => s.kind === "class")).toHaveLength(weekSessions.filter((s) => s.kind === "class").length);
    expect(sessionsForWeek(plannerSeed, -1).some((s) => s.id === "lw3")).toBe(true);
  });
  it("this week has 3 finished study sessions (matches the Focus Week challenge 3/5)", () => {
    const sessions = weekSessions.filter((s) => s.kind === "session");
    expect(sessions.filter((s) => s.done)).toHaveLength(3);
    expect(studyHours(weekSessions)).toEqual({ planned: 8, done: 4 });
  });
  it("carry forward copies only unfinished sessions and reports the real count", () => {
    const r = carryForward(plannerSeed, 0, 1);
    expect(r.moved).toBe(unfinished(weekSessions).length);
    expect(sessionsForWeek(r.state, 1).filter((s) => s.id.startsWith("cf-")).every((s) => !s.done)).toBe(true);
    expect(carryForward(r.state, 0, 1).moved).toBe(0); // idempotent
    expect(carryForward(plannerSeed, -1, 0).moved).toBe(1);
  });
  it("add, update and remove", () => {
    const s = { id: "x", day: 5, start: "17:00", end: "18:00", title: { en: "A", ar: "أ" }, course: "cs410", kind: "session" as const };
    const a = addSession(plannerSeed, 0, s);
    expect(sessionsForWeek(a, 0).some((x) => x.id === "x")).toBe(true);
    expect(sessionsForWeek(updateSession(a, "x", { done: true }), 0).find((x) => x.id === "x")?.done).toBe(true);
    expect(sessionsForWeek(removeSession(a, "x"), 0).some((x) => x.id === "x")).toBe(false);
  });
  it("findClash and suggestSlot avoid existing items", () => {
    expect(findClash(weekSessions, { day: 2, start: "14:30", end: "15:30" })?.id).toBeDefined();
    expect(findClash(weekSessions, { day: 5, start: "17:00", end: "18:00" })).toBeUndefined();
    const slot = suggestSlot(weekSessions, 60, [4])!;
    expect(findClash(weekSessions, slot)).toBeUndefined();
    expect(suggestSlot(weekSessions, 600, [4])).toBeNull();
  });
  it("linked sessions add and remove time on the task", () => {
    const task = sampleTasks.find((t) => t.id === "db-quiz-revision")!;
    const done = applySessionToTask(task, 60, true);
    expect(done).toMatchObject({ actualMinutes: 60, progress: 50, status: "In progress" });
    const undone = applySessionToTask(done, 60, false);
    expect(undone).toMatchObject({ actualMinutes: 0, progress: 0, status: "Not started" });
    expect(applySessionToTask({ ...task, estimatedMinutes: 30 }, 120, true).progress).toBe(95);
    expect(durationMin({ start: "09:00", end: "10:30" })).toBe(90);
  });
  it("sanitizePlanner rejects junk and keeps valid sessions", () => {
    expect(sanitizePlanner("x", plannerSeed)).toBe(plannerSeed);
    const bad = { weeks: { "0": [{ id: 1 }, { ...weekSessions[0] }], "9": [] } };
    expect(sanitizePlanner(bad, plannerSeed).weeks["0"]).toHaveLength(1);
    expect(sanitizePlanner({ weeks: {} }, plannerSeed)).toBe(plannerSeed);
  });
});
