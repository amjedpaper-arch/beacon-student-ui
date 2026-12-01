import { TasksHeroWaves } from "@/components/illustrations/TasksLaptopArt";
import { useI18n } from "@/lib/i18n";

export function SettingsHero() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-notes-hero shadow-card animate-fade-up">
      <TasksHeroWaves className="pointer-events-none absolute inset-0 h-full w-full rtl:-scale-x-100" />
      <div className="relative px-5 py-6 sm:px-8 sm:py-8">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.18em] text-foreground/80">
          <span className="h-0.5 w-8 rounded-full bg-primary" />
          {t("nav.settings")}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-[2.75rem] sm:leading-tight">{t("nav.settings")}</h1>
        <p className="mt-1 max-w-xl text-[0.9375rem] text-muted-foreground sm:text-lg">{t("settings.subtitle")}</p>
      </div>
    </section>
  );
}
