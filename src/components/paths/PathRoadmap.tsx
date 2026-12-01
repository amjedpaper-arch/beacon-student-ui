"use client";

import { ArrowRight, BookOpen, CheckCircle2, Circle, Clock3, Flag, PlayCircle, Sparkles } from "lucide-react";
import { Link } from "@/lib/router";
import { useTx } from "@/components/cv/cv-ui";
import { hoursLeft, roadmapHours, stageViews, type Roadmap } from "@/lib/path-roadmaps";
import { cn } from "@/lib/utils";

type Props = {
  roadmap: Roadmap;
  /** Whole modules finished so far. */
  modulesDone: number;
  /** Completes the current module. Omit for a read-only roadmap. */
  onAdvance?: () => void;
  /** Display names for linked ids, so this component stays independent from the mock data. */
  skillName: (id: string) => string;
  resourceTitle: (id: string) => string;
};

const stageTone = { done: "border-success/40 bg-success-soft/40", current: "border-primary/50 bg-primary-soft/40", upcoming: "border-border bg-card" } as const;

/** Roadmap for one learning path: stages, modules, a milestone per stage, and the skills and resources each stage links to. */
export function PathRoadmap({ roadmap, modulesDone, onAdvance, skillName, resourceTitle }: Props) {
  const { tx, ui } = useTx();
  const stages = stageViews(roadmap, modulesDone);
  const total = stages.reduce((n, s) => n + s.total, 0);
  const left = hoursLeft(roadmap, modulesDone);
  const statusLabel = { done: tx("Completed", "مكتمل"), current: tx("In progress", "قيد التقدّم"), upcoming: tx("Upcoming", "قادم") };

  return (
    <div className="grid gap-4">
      <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5"><Clock3 className="h-4 w-4" />{tx(`${roadmapHours(roadmap)} h in total`, `${roadmapHours(roadmap)} ساعة إجمالاً`)}</span>
        <span>{modulesDone >= total ? tx("Roadmap complete", "اكتملت الخارطة") : tx(`${left} h left`, `متبقّي ${left} ساعة`)}</span>
      </p>

      <ol className="grid gap-4">
        {stages.map((v, si) => (
          <li key={v.stage.id} className={cn("rounded-2xl border p-4", stageTone[v.status])}>
            <div className="flex flex-wrap items-center gap-2">
              <span className={cn("grid h-8 w-8 place-items-center rounded-full text-sm font-bold", v.status === "done" ? "bg-success text-primary-foreground" : v.status === "current" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")} aria-hidden="true">{si + 1}</span>
              <h3 className="min-w-0 flex-1 font-bold">{v.stage.title[ui]}</h3>
              <span className="rounded-full bg-card px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">{statusLabel[v.status]} · {v.done}/{v.total}</span>
            </div>

            <ul className="mt-3 grid gap-1.5">
              {v.stage.modules.map((mod, mi) => {
                const index = v.from + mi;
                const state = index < modulesDone ? "done" : index === modulesDone ? "current" : "upcoming";
                return (
                  <li key={index} className={cn("flex items-center gap-3 rounded-xl border bg-card px-3 py-2", state === "current" ? "border-primary/50" : "border-border")}>
                    {state === "done" ? <CheckCircle2 className="h-5 w-5 shrink-0 text-success" aria-hidden="true" /> : state === "current" ? <PlayCircle className="h-5 w-5 shrink-0 text-primary" aria-hidden="true" /> : <Circle className="h-5 w-5 shrink-0 text-muted-foreground" aria-hidden="true" />}
                    <span className="sr-only">{state === "done" ? tx("Done", "منجز") : state === "current" ? tx("Current", "الحالي") : tx("Upcoming", "قادم")}: </span>
                    <span className={cn("min-w-0 flex-1 text-sm", state === "done" && "text-muted-foreground line-through")}>{mod.title[ui]}</span>
                    <span className="text-xs text-muted-foreground">{mod.hours} {tx("h", "س")}</span>
                    {state === "current" && onAdvance && (
                      <button type="button" onClick={onAdvance} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-deep-btn px-3 text-xs font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                        {tx("Complete", "أكمل")}<ArrowRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>

            <p className={cn("mt-3 flex items-start gap-2 rounded-xl px-3 py-2 text-sm", v.milestoneReached ? "bg-success-soft text-success" : "bg-muted/60 text-muted-foreground")}>
              <Flag className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span><b>{tx("Milestone", "محطة")}:</b> {v.stage.milestone[ui]}{v.milestoneReached && <> · {tx("reached", "تحققت")}</>}</span>
            </p>

            {(v.stage.skills.length > 0 || v.stage.resources.length > 0) && (
              <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                {v.stage.skills.map((id) => (
                  <Link key={id} to="/skills" className="inline-flex items-center gap-1 rounded-full bg-tone-violet-soft px-2.5 py-1 font-semibold text-tone-violet hover:underline"><Sparkles className="h-3 w-3" aria-hidden="true" />{skillName(id)}</Link>
                ))}
                {v.stage.resources.map((id) => (
                  <Link key={id} to="/resources" className="inline-flex items-center gap-1 rounded-full bg-tone-blue-soft px-2.5 py-1 font-semibold text-tone-blue hover:underline"><BookOpen className="h-3 w-3" aria-hidden="true" />{resourceTitle(id)}</Link>
                ))}
              </div>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
}
