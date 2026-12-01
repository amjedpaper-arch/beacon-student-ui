import { Link } from "@/lib/router";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import hero from "@/assets/hero-dashboard.webp";
import { student } from "@/lib/dashboard-data";
import { useI18n } from "@/lib/i18n";

/**
 * The lighthouse sits near the end edge; from tablet width up the text column is capped to the
 * space before it (banner width minus the lighthouse area) so the words never cover it.
 */
export function HeroBanner() {
  const { t, l } = useI18n();
  return (
    <section className="@container relative overflow-hidden rounded-3xl bg-navy text-navy-foreground shadow-card">
      <Image
        src={hero}
        alt={t("hero.alt")}
        priority
        fetchPriority="high"
        sizes="100vw"
        className="absolute inset-0 h-full w-full object-cover object-[right_25%] rtl:-scale-x-100"
      />
      <div className="absolute inset-0 bg-hero-fade rtl:-scale-x-100 @3xl:hidden" />
      <div className="relative flex min-h-[16.25rem] flex-col justify-center px-6 py-8 sm:min-h-[18.25rem] sm:px-8 sm:py-9 md:px-[3.25rem]">
        <div className="@3xl:max-w-[calc(100cqw-27rem)]">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-navy-foreground/90">
            <span className="h-[0.1875rem] w-8 rounded-full bg-primary-glow" />
            {t("hero.eyebrow")}
          </p>
          <h1 className="mt-2 text-3xl font-extrabold sm:text-4xl tracking-tight @3xl:text-[length:clamp(2.25rem,4.6cqw,3.125rem)] @3xl:leading-[1.1]">
            {t("hero.welcome", { name: l(student.name) })}
          </h1>
          <p className="mt-3 max-w-[42.5rem] text-[1.0625rem] sm:text-lg text-navy-foreground/90 md:text-[1.1875rem]">
            {t("hero.subtitle")}
          </p>
          <div className="mt-7">
            <Link
              to="/academic-tasks"
              className="inline-flex h-12 items-center gap-3 rounded-xl bg-card px-7 text-lg font-bold text-navy shadow-pill transition-transform hover:-translate-y-0.5"
            >
              {t("hero.cta")}
              <ArrowRight className="h-5 w-5 rtl:-scale-x-100" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
