import { useEffect, useSyncExternalStore } from "react";
import { AVATAR_SRC as avatar } from "@/lib/images";
import { student } from "./dashboard-data";
import { useI18n } from "./i18n";
import { SETTINGS_KEY, defaultSettings, parseSettings, resolveTheme, type Settings } from "./settings";

let current: Settings = defaultSettings;
let hydrated = false;
const listeners = new Set<() => void>();

function read(): Settings {
  if (!hydrated && typeof window !== "undefined") {
    hydrated = true;
    try {
      current = parseSettings(JSON.parse(window.localStorage.getItem(SETTINGS_KEY) ?? "null"));
    } catch {
      current = defaultSettings;
    }
  }
  return current;
}

const subscribe = (fn: () => void) => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

const systemDark = () => window.matchMedia("(prefers-color-scheme: dark)").matches;

/** Puts the saved theme and motion choice on the page. */
export function applyAppearance(s: Settings) {
  const el = document.documentElement;
  const dark = resolveTheme(s.theme, systemDark()) === "dark";
  el.classList.toggle("dark", dark);
  el.style.colorScheme = dark ? "dark" : "light";
  el.classList.toggle("reduce-motion", s.reduceMotion);
}

export function saveSettings(s: Settings) {
  current = s;
  window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  applyAppearance(s);
  listeners.forEach((fn) => fn());
}

/** Saved settings (this browser only). Server render uses the defaults. */
export function useSavedSettings(): Settings {
  return useSyncExternalStore(subscribe, read, () => defaultSettings);
}

/** Keeps the page theme in step with saved settings and, for "System", with the device. */
export function useAppearanceSync() {
  const saved = useSavedSettings();
  useEffect(() => {
    applyAppearance(saved);
    if (saved.theme !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyAppearance(saved);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [saved]);
}

/** The student's name and photo as shown in the header, menu and settings. */
export function useProfile(s?: Settings) {
  const saved = useSavedSettings();
  const { l } = useI18n();
  const src = s ?? saved;
  const fullName = src.name ?? l(student.fullName);
  return {
    fullName,
    firstName: src.name ? src.name.trim().split(/\s+/)[0] : l(student.name),
    email: src.email,
    photo: src.photo ?? avatar,
  };
}
