import laptopArt from "@/assets/projects-laptop.webp";
import Image from "next/image";
import { TasksHeroWaves } from "@/components/illustrations/TasksLaptopArt";
import { useI18n } from "@/lib/i18n";

/**
 * Sized by the banner's own width (container queries) because the side menu changes it:
 * narrow banners stack the picture under the words; wider ones hold the words to the space
 * before the picture so they never sit on top of it.
 */
export function ProjectsHero() {
  const { t } = useI18n();
  return (
    <section className="@container relative overflow-hidden rounded-3xl border border-border bg-notes-hero shadow-card animate-fade-up">
      <TasksHeroWaves className="pointer-events-none absolute inset-0 h-full w-full rtl:-scale-x-100" />
      <div className="relative flex flex-col gap-3 px-5 pb-4 pt-6 @3xl:min-h-[11.5rem] @3xl:justify-center @3xl:px-8 @3xl:py-6 @5xl:min-h-[13rem] @5xl:px-10">
        <div className="min-w-0 @3xl:max-w-[calc(100cqw-24rem)] @5xl:max-w-[calc(100cqw-29rem)]">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-foreground/85">
            <span className="h-[0.1875rem] w-8 rounded-full bg-primary" />
            {t("projects.eyebrow")}
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight @xl:text-4xl @5xl:text-[2.875rem] @5xl:leading-tight">
            {t("projects.title")}
          </h1>
          <p className="mt-1.5 max-w-[36rem] text-[1rem] leading-snug text-muted-foreground @xl:text-[1.0625rem] @5xl:text-[1.1875rem]">
            {t("projects.subtitle")}
          </p>
        </div>
        <Image
          src={laptopArt} sizes="(min-width: 1280px) 400px, (min-width: 1024px) 336px, 80vw"
          alt={t("projects.heroAlt")}
          width={900}
          height={452}
          className="pointer-events-none w-[78%] max-w-[19rem] self-end object-contain @3xl:absolute @3xl:bottom-2 @3xl:end-6 @3xl:w-[21rem] @3xl:max-w-none @5xl:end-10 @5xl:w-[25rem]"
        />
      </div>
    </section>
  );
}
