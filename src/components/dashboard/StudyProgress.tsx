import { TrendingUp, Zap } from "lucide-react";
import { weeklyChangePercent, weeklyStudy } from "@/lib/dashboard-data";
import { IconTile } from "./IconTile";
import { useI18n } from "@/lib/i18n";

export function StudyProgress() {
  const { t } = useI18n();
  const max = Math.max(...weeklyStudy.map((d) => d.hours));

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6 animate-fade-up">
      <div className="flex gap-4 sm:gap-5">
        <IconTile icon={TrendingUp} />
        <div>
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{t("study.title")}</h2>
          <p className="text-[1.0625rem] text-muted-foreground">{t("study.subtitle")}</p>
        </div>
      </div>

      <div className="mt-3 flex flex-col gap-6 sm:flex-row sm:items-stretch xl:flex-col 2xl:flex-row">
        <div className="flex-1 sm:border-e sm:border-border sm:pe-6 xl:border-e-0 xl:pe-0 2xl:border-e 2xl:pe-6">
          <div className="flex h-[8rem] items-end justify-between gap-2 sm:gap-3">
            {weeklyStudy.map((d, i) => {
              const peak = d.hours === max;
              return (
                <div key={d.day} className="flex h-full flex-1 flex-col items-center justify-end">
                  <div
                    title={t("study.hours", { day: t(`day.${d.day}`), hours: d.hours })}
                    className={`w-full max-w-10 rounded-t-xl rounded-b-sm animate-bar-grow ${peak ? "bg-bar-peak" : "bg-bar"}`}
                    style={{ height: `${(d.hours / max) * 100}%`, animationDelay: `${i * 70}ms` }}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-3 flex justify-between gap-2 sm:gap-3">
            {weeklyStudy.map((d) => (
              <span key={d.day} className="min-w-0 flex-1 text-center text-[0.8125rem] leading-tight text-foreground/85 sm:text-[0.9375rem]">
                {t(`day.${d.day}`)}
              </span>
            ))}
          </div>
        </div>

        <aside className="flex flex-col justify-center rounded-2xl bg-insight p-6 sm:w-[14.875rem] xl:w-auto 2xl:w-[14.875rem]">
          <p className="flex items-center gap-2 text-[1.0625rem] font-bold text-primary">
            <Zap className="h-5 w-5" />
            {t("study.insight")}
          </p>
          <p className="mt-3 text-[1.1875rem] leading-snug">
            {t("study.insightBefore")} <span className="font-bold">{weeklyChangePercent}%</span>{" "}
            {t("study.insightAfter")}
          </p>
        </aside>
      </div>
    </section>
  );
}
