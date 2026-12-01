import { SquareCheckBig } from "lucide-react";
import Image from "next/image";
import tasksArt from "@/assets/tasks-checklist.webp";
import { TasksHeroWaves } from "@/components/illustrations/TasksLaptopArt";
import { useI18n } from "@/lib/i18n";

/** Same structure and sizing as the Private Notes hero: text on the start side, artwork pinned to the end. */
export function TasksHero() {
  const { t } = useI18n();
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-notes-hero shadow-card animate-fade-up">
      <TasksHeroWaves className="pointer-events-none absolute inset-0 h-full w-full rtl:-scale-x-100" />
      <div className="relative flex min-h-[10.25rem] flex-col gap-2 px-5 pb-3 pt-6 sm:px-6 md:flex-row md:items-center md:py-7">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6 md:flex-1 md:pe-[17rem] xl:pe-[25rem]">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-pill sm:h-[4.625rem] sm:w-[4.625rem]">
            <SquareCheckBig className="h-7 w-7 sm:h-9 sm:w-9" strokeWidth={2.25} />
          </span>
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-[2.75rem] md:leading-tight">{t("tasks.title")}</h1>
            <p className="mt-1 text-[1rem] text-muted-foreground sm:text-[1.0625rem] md:text-[1.25rem]">{t("tasks.subtitle")}</p>
          </div>
        </div>
        <Image
          src={tasksArt} sizes="(min-width: 1280px) 400px, 70vw"
          alt={t("tasks.heroAlt")}
          width={1280}
          height={640}
          className="pointer-events-none w-[70%] max-w-[17rem] self-end object-contain md:absolute md:bottom-1 md:end-5 md:h-[8rem] md:w-auto md:max-w-none xl:end-10 xl:h-[10rem]"
        />
      </div>
    </section>
  );
}
