"use client";

import type { ComponentType, ReactNode } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { Link } from "@/lib/router";
import { useTx } from "@/components/cv/cv-ui";
import { cn } from "@/lib/utils";

export { PageIntro, SectionHeading, EmptyState, ProgressRing, DesignOnlyBadge, useTx } from "@/components/cv/cv-ui";

export type Tone = "blue" | "violet" | "green" | "amber" | "pink";
export const toneSoft: Record<Tone, string> = {
  blue: "bg-tone-blue-soft text-tone-blue", violet: "bg-tone-violet-soft text-tone-violet", green: "bg-tone-green-soft text-tone-green",
  amber: "bg-tone-amber-soft text-tone-amber", pink: "bg-tone-pink-soft text-tone-pink",
};
export const toneBar: Record<Tone, string> = { blue: "bg-tone-blue", violet: "bg-tone-violet", green: "bg-tone-green", amber: "bg-tone-amber", pink: "bg-tone-pink" };

/** Page frame for the student pages: the shell lives in the route-group layout, this adds the shared hero. */
export function StudentPage({ eyebrow, title, subtitle, icon, actions, artwork, children }: { eyebrow: string; title: string; subtitle: string; icon?: ComponentType<{ className?: string }>; actions?: ReactNode; artwork?: ReactNode; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} subtitle={subtitle} {...(icon ? { icon } : {})} {...(actions ? { actions } : {})} {...(artwork ? { artwork } : {})} />
      <div className="flex min-w-0 flex-col gap-5">{children}</div>
    </>
  );
}

/** One card surface for every clickable tile (button or link), so lists look identical across pages. */
export const cardSurface = "rounded-3xl border border-border bg-card p-5 shadow-card";
export const cardInteractive = `${cardSurface} text-start transition hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40`;

export function ItemCard({ to, onClick, selected, className, children }: { to?: string; onClick?: () => void; selected?: boolean; className?: string; children: ReactNode }) {
  const cls = cn(cardInteractive, selected && "border-primary ring-2 ring-primary/30", className);
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return <button type="button" onClick={onClick} aria-pressed={selected} className={cls}>{children}</button>;
}

export function Panel({ className, children }: { className?: string; children: ReactNode }) {
  return <section className={cn("min-w-0 rounded-3xl border border-border bg-card p-5 shadow-card animate-fade-up", className)}>{children}</section>;
}

export function ToneIcon({ icon: Icon, tone = "violet", className }: { icon: ComponentType<{ className?: string }>; tone?: Tone; className?: string }) {
  return <span className={cn("grid h-11 w-11 shrink-0 place-items-center rounded-xl", toneSoft[tone], className)}><Icon className="h-5 w-5" /></span>;
}

export function StatCard({ icon, tone, value, label }: { icon: ComponentType<{ className?: string }>; tone: Tone; value: ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card">
      <ToneIcon icon={icon} tone={tone} />
      <div className="min-w-0"><p className="text-2xl font-extrabold leading-none">{value}</p><p className="mt-1 truncate text-sm text-muted-foreground">{label}</p></div>
    </div>
  );
}

export function Meter({ value, tone = "violet", className }: { value: number; tone?: Tone; className?: string }) {
  return <div className={cn("h-2 overflow-hidden rounded-full bg-muted", className)} role="progressbar" aria-valuenow={value} aria-valuemin={0} aria-valuemax={100}><div className={cn("h-full rounded-full transition-all duration-700", toneBar[tone])} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>;
}

/** Pill filter matching the CV Builder sub-navigation look (a group of toggle buttons: it filters one list, it does not swap panels). */
export function PillTabs<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { id: T; label: string; count?: number }[]; label: string }) {
  return (
    <div role="group" aria-label={label} className="-mx-1 overflow-x-auto px-1 pb-1">
      <div className="flex w-max gap-1 rounded-full border border-border bg-card p-1 shadow-card">
        {options.map((o) => (
          <button key={o.id} type="button" aria-pressed={value === o.id} onClick={() => onChange(o.id)}
            className={cn("flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40", value === o.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-foreground")}>
            {o.label}{o.count !== undefined && <span className={cn("rounded-full px-1.5 text-xs", value === o.id ? "bg-primary-foreground/20" : "bg-muted")}>{o.count}</span>}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Small honest label for anything that is a demonstration only. */
export function SampleNote({ children }: { children?: ReactNode }) {
  const { tx } = useTx();
  return <p className="rounded-2xl bg-info-soft px-4 py-2.5 text-sm text-info">{children ?? tx("Sample data for this preview — nothing here is sent or saved.", "بيانات نموذجية لهذه المعاينة — لا يُرسل أو يُحفظ شيء.")}</p>;
}
