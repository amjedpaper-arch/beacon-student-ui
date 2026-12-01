"use client";

import type { ComponentType, ReactNode } from "react";
import { Link } from "@/lib/router";
import { Files, Home, LayoutTemplate, Lightbulb, PencilLine, SlidersHorizontal, Sparkles } from "lucide-react";
import { CvPreview } from "./CvPreview";
import type { CvData } from "@/lib/cv";
import type { ResumeStatus } from "@/lib/cv-library";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function useTx() {
  const { locale, dir, formatDate } = useI18n();
  const ui: "en" | "ar" = locale === "ar" ? "ar" : "en";
  return { ui, dir, formatDate, tx: (en: string, ar: string) => (ui === "ar" ? ar : en) };
}

const tabs = [
  { to: "/cv-builder", icon: Home, en: "Overview", ar: "نظرة عامة", exact: true },
  { to: "/cv-builder/resumes", icon: Files, en: "My resumes", ar: "سيري الذاتية", exact: false },
  { to: "/cv-builder/templates", icon: LayoutTemplate, en: "Templates", ar: "القوالب", exact: false },
  { to: "/cv-builder/editor", icon: PencilLine, en: "Editor", ar: "المحرر", exact: false },
  { to: "/cv-builder/settings", icon: SlidersHorizontal, en: "Appearance", ar: "المظهر", exact: false },
] as const;

export function CvSubNav() {
  const { tx } = useTx();
  return (
    <nav aria-label={tx("CV Builder sections", "أقسام منشئ السيرة")} className="-mx-1 overflow-x-auto px-1 pb-1">
      <ul className="flex w-max gap-1 rounded-full border border-border bg-card p-1 shadow-card">
        {tabs.map(({ to, icon: Icon, en, ar, exact }) => (
          <li key={to}>
            <Link to={to} activeOptions={{ exact }}
              className="flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold text-muted-foreground transition-colors hover:bg-accent hover:text-foreground data-[status=active]:bg-primary data-[status=active]:text-primary-foreground">
              <Icon className="h-4 w-4" />{tx(en, ar)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function PageIntro({ eyebrow, title, subtitle, actions }: { eyebrow: string; title: string; subtitle: string; actions?: ReactNode }) {
  return (
    <header className="flex flex-col gap-4 animate-fade-up md:flex-row md:items-end md:justify-between">
      <div className="min-w-0">
        <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[0.14em] text-foreground/80">
          <span className="h-[0.1875rem] w-8 rounded-full bg-primary" />{eyebrow}
        </p>
        <h1 className="mt-1.5 text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        <p className="mt-1 max-w-2xl text-muted-foreground sm:text-[1.0625rem]">{subtitle}</p>
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </header>
  );
}

export function SectionHeading({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-2">
      <div>
        <h2 className="text-xl font-bold tracking-tight">{title}</h2>
        {subtitle && <p className="text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

/** A real A4 template page shrunk into a card. */
export function TemplateThumb({ data, templateId, showPhoto = true, className }: { data: CvData; templateId: string; showPhoto?: boolean; className?: string }) {
  return (
    <div className={cn("pointer-events-none aspect-[210/297] overflow-hidden rounded-xl bg-card ring-1 ring-border", className)} aria-hidden>
      <CvPreview data={data} templateId={templateId} showPhoto={showPhoto} />
    </div>
  );
}

const statusStyle: Record<ResumeStatus, string> = {
  ready: "bg-success-soft text-success",
  review: "bg-medium-soft text-medium",
  draft: "bg-info-soft text-info",
};
export function StatusBadge({ status }: { status: ResumeStatus }) {
  const { tx } = useTx();
  const label = { ready: tx("Ready to send", "جاهزة للإرسال"), review: tx("Needs review", "تحتاج مراجعة"), draft: tx("Draft", "مسودة") }[status];
  return <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold", statusStyle[status])}><span className="h-1.5 w-1.5 rounded-full bg-current" />{label}</span>;
}

export function ProgressRing({ value, size = 56, label }: { value: number; size?: number; label?: string }) {
  const r = (size - 8) / 2, c = 2 * Math.PI * r;
  return (
    <div className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }} role="img" aria-label={label ?? `${value}%`}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={6} className="stroke-muted" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={6} strokeLinecap="round" className="stroke-primary transition-all duration-700" strokeDasharray={c} strokeDashoffset={c - (c * value) / 100} />
      </svg>
      <span className="absolute text-xs font-extrabold">{value}%</span>
    </div>
  );
}

export function EmptyState({ icon: Icon, title, body, action, art }: { icon: ComponentType<{ className?: string }>; title: string; body: string; action?: ReactNode; art?: string }) {
  return (
    <div className="flex flex-col items-center rounded-3xl border border-dashed border-border bg-card px-6 py-12 text-center shadow-card animate-fade-up">
      {art ? <img src={art} alt="" className="mb-4 h-36 w-auto object-contain" /> : <span className="mb-4 grid h-16 w-16 place-items-center rounded-2xl bg-primary-soft text-primary"><Icon className="h-8 w-8" /></span>}
      <h3 className="text-xl font-bold">{title}</h3>
      <p className="mt-1 max-w-md text-muted-foreground">{body}</p>
      {action && <div className="mt-5 flex flex-wrap justify-center gap-2">{action}</div>}
    </div>
  );
}

export function TipCard({ title, body, index }: { title: string; body: string; index: number }) {
  return (
    <div className="flex gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-tone-amber-soft text-tone-amber"><Lightbulb className="h-5 w-5" /></span>
      <div>
        <p className="text-xs font-bold text-muted-foreground">#{index + 1}</p>
        <h3 className="font-bold">{title}</h3>
        <p className="mt-0.5 text-sm text-muted-foreground">{body}</p>
      </div>
    </div>
  );
}

/** Marks controls that show the intended design but are not wired up yet. */
export function DesignOnlyBadge() {
  const { tx } = useTx();
  return <span className="inline-flex items-center gap-1 rounded-full bg-tone-violet-soft px-2.5 py-1 text-xs font-bold text-tone-violet"><Sparkles className="h-3 w-3" />{tx("Design preview", "معاينة تصميم")}</span>;
}
