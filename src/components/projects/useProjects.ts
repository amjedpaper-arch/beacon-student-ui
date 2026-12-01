import { useCallback, useEffect, useState } from "react";
import { normalizeProject, sampleProjects, type Project } from "@/lib/projects";

const STORAGE_KEY = "beacon.projects.v1";

/** Reads the saved projects once (e.g. for search) without subscribing to changes. */
export function loadStoredProjects(): Project[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Project[]) : sampleProjects;
  } catch {
    return sampleProjects;
  }
}

/** Projects are kept in this browser only (no account/database yet). */
export function useProjects() {
  const [projects, setProjects] = useState<Project[]>(sampleProjects);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setProjects(loadStoredProjects());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [projects, loaded]);

  const upsert = useCallback((project: Project) => {
    const next = normalizeProject(project);
    setProjects((prev) =>
      prev.some((p) => p.id === next.id) ? prev.map((p) => (p.id === next.id ? next : p)) : [next, ...prev],
    );
  }, []);

  const update = useCallback((id: string, patch: Partial<Project>) => {
    setProjects((prev) => prev.map((p) => (p.id === id ? normalizeProject({ ...p, ...patch }) : p)));
  }, []);

  const remove = useCallback((id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  }, []);

  return { projects, loaded, upsert, update, remove };
}
