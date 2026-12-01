import { useCallback, useEffect, useState } from "react";
import { sampleProgress, type PathProgress } from "@/lib/paths";

const STORAGE_KEY = "beacon.path-progress.v1";

/** Path progress is kept in this browser only (no account/database yet). */
export function usePathProgress() {
  const [progress, setProgress] = useState<PathProgress>(sampleProgress);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setProgress(JSON.parse(raw) as PathProgress);
    } catch {
      /* keep the sample progress */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  }, [progress, loaded]);

  const set = useCallback((id: string, percent: number) => {
    setProgress((prev) => ({ ...prev, [id]: Math.min(100, Math.max(0, Math.round(percent))) }));
  }, []);

  return { progress, set };
}
