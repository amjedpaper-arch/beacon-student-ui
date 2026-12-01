import { lastWeekSessions, nextWeekSessions, weekSessions } from "./student-demo";
import type { PlannerState } from "./planner";

/** Starting point of the demo planner: last week, this week and next week (classes repeat, so they live in this week). */
export const plannerSeed: PlannerState = { weeks: { "-1": lastWeekSessions, "0": weekSessions, "1": nextWeekSessions } };
