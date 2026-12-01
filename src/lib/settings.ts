/** Settings rules: defaults, regions, theme resolution, change detection and profile validation. Stored in the browser until a backend exists. */
import type { Locale, Localized } from "./i18n";

export type ThemePref = "light" | "dark" | "system";
export const THEMES: ThemePref[] = ["light", "dark", "system"];

export const NOTIFICATION_KEYS = ["course", "tasks", "career", "announcements"] as const;
export type NotificationKey = (typeof NOTIFICATION_KEYS)[number];

export const WEEK_STARTS = ["sat", "sun", "mon"] as const;
export type WeekStart = (typeof WEEK_STARTS)[number];

export const SERVICES = ["drive", "github", "linkedin"] as const;
export type Service = (typeof SERVICES)[number];

export const REGIONS = [
  { id: "ye", label: { en: "Yemen", ar: "اليمن" }, offset: "+03:00" },
  { id: "sa", label: { en: "Saudi Arabia", ar: "السعودية" }, offset: "+03:00" },
  { id: "ae", label: { en: "United Arab Emirates", ar: "الإمارات" }, offset: "+04:00" },
  { id: "om", label: { en: "Oman", ar: "عُمان" }, offset: "+04:00" },
  { id: "eg", label: { en: "Egypt", ar: "مصر" }, offset: "+02:00" },
  { id: "jo", label: { en: "Jordan", ar: "الأردن" }, offset: "+03:00" },
  { id: "gb", label: { en: "United Kingdom", ar: "المملكة المتحدة" }, offset: "+00:00" },
] as const satisfies readonly { id: string; label: Localized; offset: string }[];
export type RegionId = (typeof REGIONS)[number]["id"];

export type Settings = {
  /** null = the sample student's name in the current language. */
  name: string | null;
  email: string;
  /** Data URL of an uploaded photo; null = default avatar. */
  photo: string | null;
  locale: Locale;
  region: RegionId;
  theme: ThemePref;
  notifications: Record<NotificationKey, boolean>;
  twoStep: boolean;
  weekStart: WeekStart;
  reduceMotion: boolean;
  connected: Record<Service, boolean>;
};

export const defaultSettings: Settings = {
  name: null,
  email: "ghada@psu.edu.ye",
  photo: null,
  locale: "en",
  region: "ye",
  theme: "light",
  notifications: { course: true, tasks: true, career: true, announcements: true },
  twoStep: false,
  weekStart: "sat",
  reduceMotion: false,
  connected: { drive: true, github: false, linkedin: false },
};

export const PHOTO_MAX_BYTES = 1024 * 1024;
export const isPhotoTooBig = (bytes: number) => bytes > PHOTO_MAX_BYTES;

/** "System" follows the device's light/dark setting. */
export function resolveTheme(pref: ThemePref, systemDark: boolean): "light" | "dark" {
  return pref === "system" ? (systemDark ? "dark" : "light") : pref;
}

export function regionLabel(id: RegionId, locale: Locale): string {
  const r = REGIONS.find((x) => x.id === id) ?? REGIONS[0];
  return `${r.label[locale]} (GMT ${r.offset})`;
}

function same(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a !== "object" || typeof b !== "object" || !a || !b) return false;
  const ka = Object.keys(a);
  if (ka.length !== Object.keys(b).length) return false;
  return ka.every((k) => same((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]));
}

/** Names of the settings that differ — empty means nothing to save. */
export function changedKeys(saved: Settings, draft: Settings): (keyof Settings)[] {
  return (Object.keys(saved) as (keyof Settings)[]).filter((k) => !same(saved[k], draft[k]));
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const NAME_MAX = 60;

export function validateProfile(p: { name: string; email: string }): { name?: "settings.errName"; email?: "settings.errEmail" } {
  const errs: { name?: "settings.errName"; email?: "settings.errEmail" } = {};
  const name = p.name.trim();
  if (!name || name.length > NAME_MAX) errs.name = "settings.errName";
  if (!EMAIL_RE.test(p.email.trim())) errs.email = "settings.errEmail";
  return errs;
}

const pick = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(v as T) ? (v as T) : fallback;

const flags = <K extends string>(v: unknown, keys: readonly K[], fallback: Record<K, boolean>): Record<K, boolean> => {
  const src = (v && typeof v === "object" ? v : {}) as Record<string, unknown>;
  return Object.fromEntries(keys.map((k) => [k, typeof src[k] === "boolean" ? src[k] : fallback[k]])) as Record<K, boolean>;
};

/** Reads saved settings safely: anything missing or broken falls back to the default. */
export function parseSettings(raw: unknown): Settings {
  const d = defaultSettings;
  if (!raw || typeof raw !== "object") return d;
  const r = raw as Partial<Record<keyof Settings, unknown>>;
  return {
    name: typeof r.name === "string" && r.name.trim() ? r.name : null,
    email: typeof r.email === "string" && EMAIL_RE.test(r.email) ? r.email : d.email,
    photo: typeof r.photo === "string" && r.photo.startsWith("data:image/") ? r.photo : null,
    locale: pick(r.locale, ["en", "ar"] as const, d.locale),
    region: pick(r.region, REGIONS.map((x) => x.id), d.region),
    theme: pick(r.theme, THEMES, d.theme),
    notifications: flags(r.notifications, NOTIFICATION_KEYS, d.notifications),
    twoStep: typeof r.twoStep === "boolean" ? r.twoStep : d.twoStep,
    weekStart: pick(r.weekStart, WEEK_STARTS, d.weekStart),
    reduceMotion: typeof r.reduceMotion === "boolean" ? r.reduceMotion : d.reduceMotion,
    connected: flags(r.connected, SERVICES, d.connected),
  };
}

export const SETTINGS_KEY = "beacon.settings.v1";

/** Runs before the page paints so a dark theme never flashes light. Keep in sync with resolveTheme. */
export const themeBootScript = `try{var s=JSON.parse(localStorage.getItem("${SETTINGS_KEY}")||"{}"),t=s.theme,d=t==="dark"||(t==="system"&&matchMedia("(prefers-color-scheme: dark)").matches),e=document.documentElement;e.classList.toggle("dark",d);e.style.colorScheme=d?"dark":"light";e.classList.toggle("reduce-motion",s.reduceMotion===true)}catch(_){}`;
