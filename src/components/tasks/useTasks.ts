import { useCallback, useEffect, useState } from "react";
import { normalizeTask, sampleTasks, type AcademicTask } from "@/lib/tasks";

const STORAGE_KEY = "beacon.academic-tasks.v2";

/** Drops repeated tasks: same id, or identical title, course, type and due date. */
export function dedupeTasks(list: AcademicTask[]): AcademicTask[] {
  const seen = new Set<string>();
  return list.filter((t) => {
    const keys = [`id:${t.id}`, `c:${t.title.trim().toLowerCase()}|${t.course}|${t.type}|${t.dueAt}`];
    if (keys.some((k) => seen.has(k))) return false;
    keys.forEach((k) => seen.add(k));
    return true;
  });
}

/** Reads the saved tasks once (e.g. for search) without subscribing to changes. */
export function loadStoredTasks(): AcademicTask[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? dedupeTasks(JSON.parse(raw) as AcademicTask[]) : sampleTasks;
  } catch {
    return sampleTasks;
  }
}

/** Tasks are kept in this browser only (no account/database yet). */
export function useTasks() {
  const [tasks, setTasks] = useState<AcademicTask[]>(sampleTasks);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTasks(loadStoredTasks());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks, loaded]);

  const upsert = useCallback((task: AcademicTask) => {
    const next = normalizeTask(task);
    setTasks((prev) =>
      prev.some((t) => t.id === next.id) ? prev.map((t) => (t.id === next.id ? next : t)) : [next, ...prev],
    );
  }, []);

  const update = useCallback((id: string, patch: Partial<AcademicTask>) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? normalizeTask({ ...t, ...patch }) : t)));
  }, []);

  const remove = useCallback((id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { tasks, loaded, upsert, update, remove };
}
