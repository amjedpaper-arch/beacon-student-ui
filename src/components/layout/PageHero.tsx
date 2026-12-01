import type { ComponentType, ReactNode } from "react";
import { TasksHeroWaves } from "@/components/illustrations/TasksLaptopArt";

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
  icon?: ComponentType<{ className?: string; strokeWidth?: number }>;
  actions?: ReactNode;
  artwork?: ReactNode;
};

/**
 * Shared page banner. Same surface, waves, eyebrow and type scale as the Tasks / Notes / Projects
 * heroes, so pages without bespoke artwork still feel like part of the same product.
 */
export function PageHero({ eyebrow, title, subtitle, icon: Icon, actions, artwork }: Props) {
  return (
    <section className="@container relative overflow-hidden rounded-3xl border border-border bg-notes-hero shadow-card animate-fade-up">
      <TasksHeroWaves className="pointer-events-none absolute inset-0 h-full w-full rtl:-scale-x-100" />
      <div className="relative flex flex-col gap-4 px-5 pb-4 pt-6 @2xl:min-h-[10.25rem] @2xl:flex-row @2xl:items-center @2xl:justify-between @2xl:px-8 @2xl:py-7">
        <div className={artwork ? "flex min-w-0 items-center gap-4 @2xl:max-w-[calc(100%-20rem)] @2xl:gap-6" : "flex min-w-0 items-center gap-4 @2xl:gap-6"}>
          {Icon && (
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-pill @2xl:h-[4.625rem] @2xl:w-[4.625rem]">
              <Icon className="h-7 w-7 @2xl:h-9 @2xl:w-9" strokeWidth={2.25} />
            </span>
          )}
          <div className="min-w-0">
            <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-foreground/85">
              <span className="h-[0.1875rem] w-8 rounded-full bg-primary" />
              {eyebrow}
            </p>
            <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight @2xl:text-[2.75rem] @2xl:leading-tight">{title}</h1>
            <p className="mt-1 max-w-[38rem] text-[1rem] text-muted-foreground @2xl:text-[1.1875rem]">{subtitle}</p>
            {artwork && actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
          </div>
        </div>
        {!artwork && actions && <div className="flex flex-wrap gap-2 @2xl:justify-end">{actions}</div>}
        {artwork}
      </div>
    </section>
  );
}
