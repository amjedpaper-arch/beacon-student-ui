import roadArt from "@/assets/paths-road.webp";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";

/**
 * Sized by the banner's own width (container queries) because the side menu changes it:
 * narrow banners show the picture under the words; wider ones place it at the end edge,
 * faded into the sky colour, with the words held to the space before it.
 */
export function PathsHero() {
  const { t } = useI18n();
  return (
    <section className="@container relative overflow-hidden rounded-3xl border border-border bg-paths-hero shadow-card animate-fade-up">
      <Image
        src={roadArt} sizes="(min-width: 1024px) 420px, 80vw"
        alt={t("paths.heroAlt")}
        width={854}
        height={784}
        className="pointer-events-none absolute inset-y-0 end-0 hidden h-full w-auto max-w-[52%] object-cover object-left-top [mask-image:linear-gradient(to_right,transparent,black_22%)] rtl:-scale-x-100 @3xl:block"
      />
      <div className="relative px-5 pt-6 @3xl:flex @3xl:min-h-[14rem] @3xl:flex-col @3xl:justify-center @3xl:px-8 @3xl:py-7 @5xl:min-h-[16.5rem] @5xl:px-10">
        <div className="min-w-0 @3xl:max-w-[calc(100cqw-21rem)] @5xl:max-w-[calc(100cqw-25rem)]">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-foreground/85">
            <span className="h-[0.1875rem] w-8 rounded-full bg-primary" />
            {t("paths.eyebrow")}
          </p>
          <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight @xl:text-4xl @5xl:text-[2.875rem] @5xl:leading-tight">
            {t("paths.title")}
          </h1>
          <p className="mt-1.5 max-w-[34rem] text-[1rem] leading-snug text-muted-foreground @xl:text-[1.0625rem] @5xl:text-[1.1875rem]">
            {t("paths.subtitle")}
          </p>
        </div>
      </div>
      <Image
        src={roadArt}
        sizes="100vw"
        alt=""
        aria-hidden
        width={854}
        height={784}
        className="pointer-events-none mt-2 h-52 w-full object-cover object-[center_45%] [mask-image:linear-gradient(to_bottom,transparent,black_30%)] rtl:-scale-x-100 @3xl:hidden"
      />
    </section>
  );
}
