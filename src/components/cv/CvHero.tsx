import type { ReactNode } from "react";
import Image from "next/image";
import { FileText } from "lucide-react";
import cvArt from "@/assets/cv-documents.webp";
import { TasksHeroWaves } from "@/components/illustrations/TasksLaptopArt";

export function CvHero({ title, subtitle, children }: { title: string; subtitle: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-notes-hero shadow-card animate-fade-up">
      <TasksHeroWaves className="pointer-events-none absolute inset-0 h-full w-full rtl:-scale-x-100" />
      <div className="relative flex min-h-[10.25rem] flex-col gap-2 px-5 pb-3 pt-6 sm:px-6 md:flex-row md:items-center md:py-7">
        <div className="flex min-w-0 items-center gap-4 sm:gap-6 md:flex-1 md:pe-[12rem] xl:pe-[15rem]">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-pill sm:h-[4.625rem] sm:w-[4.625rem]">
            <FileText className="h-7 w-7 sm:h-9 sm:w-9" strokeWidth={2.25} />
          </span>
          <div className="min-w-0">
            <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl md:text-[2.75rem] md:leading-tight">{title}</h1>
            <p className="mt-1 text-[1rem] text-muted-foreground sm:text-[1.0625rem] md:text-[1.25rem]">{subtitle}</p>
            {children && <div className="mt-4 flex flex-wrap gap-2">{children}</div>}
          </div>
        </div>
        <Image src={cvArt} sizes="(min-width: 1024px) 420px, 80vw" alt="" width={912} height={736} className="pointer-events-none w-[45%] max-w-[10rem] self-end object-contain md:absolute md:bottom-1 md:end-5 md:h-[8.5rem] md:w-auto md:max-w-none xl:end-10 xl:h-[10rem]" />
      </div>
    </section>
  );
}
