import { DEMO_NOW, daysFromDemo, demoDate } from "./demo-clock";
import { sampleTasks, isOverdue, pickNextAction, taskStats, upcomingTasks } from "./tasks";
import { sampleNotes, queryNotes } from "./notes";

describe("demo clock", () => {
  it("demoDate is relative to Thu 26 Nov 2026", () => {
    expect(demoDate(0)).toBe("2026-11-26T09:00:00");
    expect(demoDate(7, "18:30")).toBe("2026-12-03T18:30:00");
    expect(demoDate(-3)).toBe("2026-11-23T09:00:00");
    expect(daysFromDemo("2026-11-29T09:00:00")).toBe(3);
  });
  it("dashboard task views come from the same list", () => {
    expect(sampleTasks.filter((t) => isOverdue(t, DEMO_NOW)).map((t) => t.id)).toEqual(["capstone-1", "quiz-4", "homework-late"]);
    expect(upcomingTasks(sampleTasks, DEMO_NOW).map((t) => t.id)).toEqual(["research-proposal", "db-quiz-revision", "capstone-arch"]);
    expect(pickNextAction(sampleTasks, DEMO_NOW)?.id).toBe("capstone-arch");
    expect(taskStats(sampleTasks, DEMO_NOW)).toMatchObject({ total: 7, overdue: 3, completed: 0 });
  });
  it("next action is null when everything is done", () => {
    expect(pickNextAction(sampleTasks.map((t) => ({ ...t, status: "Completed" as const })), DEMO_NOW)).toBeNull();
  });
  it("sample notes are recent relative to the demo clock, so 7d/30d filters work", () => {
    expect(queryNotes(sampleNotes, { filter: "all", range: "7d" }).length).toBeGreaterThan(0);
    expect(queryNotes(sampleNotes, { filter: "all", range: "30d" }).length).toBe(sampleNotes.length);
  });
});
