import { Bell, ChevronRight, Globe, Info, Layers, Palette, ShieldCheck, SlidersHorizontal, UserRound, type LucideIcon } from "lucide-react";
import type { MessageKey } from "@/lib/i18n-dict";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export const SETTINGS_SECTIONS = ["account", "notifications", "language", "appearance", "privacy", "connected", "preferences", "about"] as const;
export type SettingsSection = (typeof SETTINGS_SECTIONS)[number];

export const sectionMeta: Record<SettingsSection, { icon: LucideIcon; label: MessageKey }> = {
  account: { icon: UserRound, label: "settings.nav.account" },
  notifications: { icon: Bell, label: "settings.nav.notifications" },
  language: { icon: Globe, label: "settings.nav.language" },
  appearance: { icon: Palette, label: "settings.nav.appearance" },
  privacy: { icon: ShieldCheck, label: "settings.nav.privacy" },
  connected: { icon: Layers, label: "settings.nav.connected" },
  preferences: { icon: SlidersHorizontal, label: "settings.nav.preferences" },
  about: { icon: Info, label: "settings.nav.about" },
};

/** Section list: a side card on wide screens, a scrollable pill row above the content on smaller ones. */
export function SettingsNav({ value, onChange }: { value: SettingsSection; onChange: (s: SettingsSection) => void }) {
  const { t } = useI18n();
  return (
    <nav
      aria-label={t("settings.sections")}
      className="-mx-3 overflow-x-auto px-3 pb-1 sm:-mx-4 sm:px-4 md:-mx-5 md:px-5 xl:sticky xl:top-[6rem] xl:mx-0 xl:overflow-visible xl:rounded-3xl xl:border xl:border-border xl:bg-card xl:p-3 xl:shadow-card"
    >
      <ul className="flex gap-2 xl:flex-col xl:gap-1">
        {SETTINGS_SECTIONS.map((id) => {
          const { icon: Icon, label } = sectionMeta[id];
          const active = id === value;
          return (
            <li key={id} className="shrink-0">
              <button
                type="button"
                onClick={() => onChange(id)}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-11 w-full items-center gap-3 whitespace-nowrap rounded-full px-4 text-[0.9375rem] font-medium transition-colors xl:h-12 xl:rounded-2xl xl:text-base",
                  active
                    ? "bg-primary-btn text-primary-foreground shadow-pill"
                    : "border border-border bg-card hover:border-primary-glow hover:text-primary xl:border-transparent xl:bg-transparent xl:hover:bg-muted",
                )}
              >
                <Icon className="h-5 w-5 shrink-0" strokeWidth={1.75} />
                <span className="flex-1 text-start">{t(label)}</span>
                {active && <ChevronRight className="hidden h-5 w-5 shrink-0 rtl:-scale-x-100 xl:block" />}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
