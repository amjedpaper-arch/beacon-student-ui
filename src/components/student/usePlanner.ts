import { useCallback } from "react";
import { usePersistentState } from "@/lib/persist";
import { plannerSeed } from "@/lib/planner-demo";
import { addSession, carryForward, removeSession, replaceSession, sanitizePlanner, updateSession, type PlannerState } from "@/lib/planner";
import type { Session } from "@/lib/student-demo";

const KEY = "beacon.planner.v1";
const sanitize = (v: unknown) => sanitizePlanner(v, plannerSeed);

/**
 * Planner state shared by the Planner page and anything that schedules study time (e.g. the Support improvement plan).
 * Kept in this browser only; swap `usePersistentState` for an account-backed store when the real service exists.
 */
export function usePlanner() {
  const [state, setState] = usePersistentState<PlannerState>(KEY, plannerSeed, sanitize);
  const add = useCallback((week: number, s: Session) => setState((p) => addSession(p, week, s)), [setState]);
  const patch = useCallback((id: string, p: Partial<Session>) => setState((st) => updateSession(st, id, p)), [setState]);
  const replace = useCallback((s: Session) => setState((st) => replaceSession(st, s)), [setState]);
  const remove = useCallback((id: string) => setState((st) => removeSession(st, id)), [setState]);
  const carry = useCallback((from: number, to: number) => {
    const res = carryForward(state, from, to);
    if (res.moved > 0) setState(res.state);
    return res.moved;
  }, [state, setState]);
  const reset = useCallback(() => setState(plannerSeed), [setState]);
  return { state, add, patch, replace, remove, carry, reset };
}
