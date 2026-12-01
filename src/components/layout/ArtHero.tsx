import type { ComponentType, ReactNode } from "react";
import { PageHeroWaves } from "@/components/illustrations/PageArt";

type Props = {
  eyebrow: string;
  title: string;
  subtitle: string;
  icon: ComponentType<{ className?: string; strokeWidth?: number }>;
  artwork: ReactNode;
  actions?: ReactNode;
  children: ReactNode;
};

/**
 * Page hero with bespoke artwork, plus the shared content wrapper. Same surface,
 * waves, icon treatment and type scale as the Tasks / Notes / Planner / Courses
 * heroes, so every page that has a page-specific illustration feels like part of
 * one product.
 *
 * The artwork is pinned to the end edge on wide banners and drops under the words
 * on narrow ones (container queries), mirroring TasksHero / NotesHero exactly.
 */
export function ArtHero({ eyebrow, title, subtitle, icon: Icon, artwork, actions, children }: Props) {
  return (
    <>
      <section className="@container relative overflow-hidden rounded-3xl border border-border bg-notes-hero shadow-card animate-fade-up">
        <PageHeroWaves className="pointer-events-none absolute inset-0 h-full w-full rtl:-scale-x-100" />
        <div className="relative flex min-h-[10.25rem] flex-col gap-2 px-5 pb-3 pt-6 sm:px-6 md:flex-row md:items-center md:py-7">
          <div className="flex min-w-0 items-center gap-4 sm:gap-6 md:flex-1 md:pe-[17rem] xl:pe-[25rem]">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-pill sm:h-[4.625rem] sm:w-[4.625rem]">
              <Icon className="h-7 w-7 sm:h-9 sm:w-9" strokeWidth={2.25} />
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-foreground/85 sm:text-sm">
                <span className="h-[0.1875rem] w-8 rounded-full bg-primary" />
                {eyebrow}
              </p>
              <h1 className="mt-1 text-2xl font-extrabold tracking-tight sm:text-3xl md:text-[2.75rem] md:leading-tight">{title}</h1>
              <p className="mt-1 text-[1rem] text-muted-foreground sm:text-[1.0625rem] md:text-[1.25rem]">{subtitle}</p>
              {actions && <div className="mt-4 flex flex-wrap gap-2">{actions}</div>}
            </div>
          </div>
          <div className="pointer-events-none w-[70%] max-w-[17rem] self-end object-contain md:absolute md:bottom-1 md:end-5 md:h-[8rem] md:w-auto md:max-w-none xl:end-10 xl:h-[10rem] [&>svg]:h-full [&>svg]:w-full">
            {artwork}
          </div>
        </div>
      </section>
      <div className="flex min-w-0 flex-col gap-5">{children}</div>
    </>
  );
}