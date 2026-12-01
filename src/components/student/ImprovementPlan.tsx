"use client";

import { CalendarPlus, CheckCircle2, Circle, HandHelping, ListChecks, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Meter, Panel, SectionHeading, useTx } from "@/components/student/kit";
import { planProgress, type Difficulty, type PlanStep, type StepKind } from "@/lib/improvement-plan";
import { cn } from "@/lib/utils";

export type PlanCourse = { id: string; code: string; name: string; focusTopic: string | null; dueNote: string | null };
type Props = {
  difficulties: Difficulty[];
  steps: PlanStep[];
  courses: PlanCourse[];
  doneIds: string[];
  onToggle: (stepId: string) => void;
  /** Schedules a study step in the planner (the parent decides where). */
  onSchedule: (step: PlanStep) => void;
  /** Opens the "ask a person" form for a course. */
  onAskHelp: (step: PlanStep) => void;
};

/** "Where am I struggling and what do I do about it": courses that need attention + a short, checkable plan. Presentation only. */
export function ImprovementPlan({ difficulties, steps, courses, doneIds, onToggle, onSchedule, onAskHelp }: Props) {
  const { tx } = useTx();
  const progress = planProgress(steps, doneIds);
  const label: Record<StepKind, (c: PlanCourse) => string> = {
    review: (c) => (c.focusTopic ? tx(`Review "${c.focusTopic}" notes`, `راجع ملاحظات «${c.focusTopic}»`) : tx("Review your latest notes", "راجع آخر ملاحظاتك")),
    practice: (c) => tx(`Practice problems for ${c.code}`, `حلّ تمارين لمقرر ${c.code}`),
    help: (c) => tx(`Ask for help with ${c.code}`, `اطلب مساعدة في ${c.code}`),
  };

  return (
    <Panel>
      <SectionHeading title={tx("Where to focus", "أين تركّز")} />
      {difficulties.length === 0 ? (
        <div className="mt-3 flex items-center gap-3 rounded-2xl bg-success-soft p-4 text-success">
          <CheckCircle2 className="h-6 w-6 shrink-0" />
          <div><p className="font-bold">{tx("No course needs urgent attention", "لا يحتاج أي مقرر إلى اهتمام عاجل")}</p><p className="text-sm">{tx("All your active courses are at 50% or more. Keep your current rhythm.", "جميع مقرراتك النشطة عند 50٪ أو أكثر. حافظ على وتيرتك.")}</p></div>
        </div>
      ) : (
        <>
          <ul className="mt-3 grid gap-3 md:grid-cols-2">
            {difficulties.map((d) => {
              const c = courses.find((x) => x.id === d.courseId);
              if (!c) return null;
              return (
                <li key={d.courseId} className="rounded-2xl border border-border bg-muted/40 p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-bold"><span dir="ltr">{c.code}</span> · {c.name}</p>
                    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold", d.severity === "high" ? "bg-critical-soft text-destructive" : "bg-tone-amber-soft text-tone-amber")}>
                      <TrendingDown className="h-3.5 w-3.5" />{d.severity === "high" ? tx("Needs attention", "يحتاج اهتماماً") : tx("Slightly behind", "متأخر قليلاً")}
                    </span>
                  </div>
                  <Meter value={d.progress} tone={d.severity === "high" ? "pink" : "amber"} className="mt-3" />
                  <p className="mt-1.5 text-sm text-muted-foreground">{tx(`Course progress ${d.progress}%`, `تقدّم المقرر ${d.progress}%`)}{c.focusTopic && <> · {tx("Current topic", "الموضوع الحالي")}: <b className="text-foreground">{c.focusTopic}</b></>}</p>
                  {c.dueNote && <p className="mt-1 text-sm font-semibold text-tone-amber">{c.dueNote}</p>}
                </li>
              );
            })}
          </ul>

          <div className="mt-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="flex items-center gap-2 font-bold"><ListChecks className="h-5 w-5 text-primary" />{tx("Your improvement plan", "خطتك للتحسّن")}</p>
              <p className="text-sm font-semibold text-muted-foreground" aria-live="polite">{progress}% {tx("done", "منجز")}</p>
            </div>
            <Meter value={progress} tone="green" className="mt-2" />
            <ul className="mt-3 grid gap-2">
              {steps.map((s) => {
                const c = courses.find((x) => x.id === s.courseId);
                if (!c) return null;
                const done = doneIds.includes(s.id);
                return (
                  <li key={s.id} className={cn("flex flex-wrap items-center gap-3 rounded-2xl border bg-card p-3", done ? "border-success/40" : "border-border")}>
                    <button type="button" role="checkbox" aria-checked={done} aria-label={label[s.kind](c)} onClick={() => onToggle(s.id)} className="shrink-0 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                      {done ? <CheckCircle2 className="h-6 w-6 text-success" /> : <Circle className="h-6 w-6 text-muted-foreground" />}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className={cn("text-sm font-semibold", done && "text-muted-foreground line-through")}>{label[s.kind](c)}</p>
                      <p className="text-xs text-muted-foreground"><span dir="ltr">{c.code}</span> · {s.minutes} {tx("min", "دقيقة")}</p>
                    </div>
                    {!done && s.kind !== "help" && <Button variant="outline" size="sm" className="rounded-full" onClick={() => onSchedule(s)}><CalendarPlus className="h-4 w-4" />{tx("Add to planner", "أضف للمخطط")}</Button>}
                    {!done && s.kind === "help" && <Button variant="outline" size="sm" className="rounded-full" onClick={() => onAskHelp(s)}><HandHelping className="h-4 w-4" />{tx("Request help", "اطلب مساعدة")}</Button>}
                  </li>
                );
              })}
            </ul>
          </div>
        </>
      )}
    </Panel>
  );
}
