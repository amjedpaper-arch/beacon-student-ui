import { useCallback, useSyncExternalStore } from "react";

/**
 * Tiny localStorage-backed state for client components.
 * - SSR/hydration safe: the server and the first client render both see `initial`;
 *   the stored value appears right after hydration (no mismatch warning).
 * - Shared between components and synced across tabs (`storage` event).
 * - Never throws: if storage is blocked (private mode, quota) the value lives in memory for the session.
 * `initial` MUST be a stable reference (module constant) and `sanitize` should return a valid value for any input.
 */
type Entry = { raw: string | null; value: unknown };

const cache = new Map<string, Entry>();
const memoryOnly = new Set<string>();
const listeners = new Set<() => void>();

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function read<T>(key: string, initial: T, sanitize?: (v: unknown) => T): T {
  const cached = cache.get(key);
  if (memoryOnly.has(key) && cached) return cached.value as T;
  const raw = readRaw(key);
  if (cached && cached.raw === raw) return cached.value as T;
  let value: T = initial;
  if (raw !== null) {
    try {
      const parsed: unknown = JSON.parse(raw);
      value = sanitize ? sanitize(parsed) : (parsed as T);
    } catch {
      value = initial;
    }
  }
  cache.set(key, { raw, value });
  return value;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

export function usePersistentState<T>(key: string, initial: T, sanitize?: (v: unknown) => T) {
  const value = useSyncExternalStore(
    subscribe,
    () => read(key, initial, sanitize),
    () => initial,
  );
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = read(key, initial, sanitize);
      const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      const raw = JSON.stringify(resolved);
      try {
        window.localStorage.setItem(key, raw);
        memoryOnly.delete(key);
      } catch {
        memoryOnly.add(key);
      }
      cache.set(key, { raw, value: resolved });
      listeners.forEach((l) => l());
    },
    [key, initial, sanitize],
  );
  return [value, set] as const;
}
