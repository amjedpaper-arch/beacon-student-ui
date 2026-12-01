"use client";

import { Bed, CalendarClock, Gauge, HeartPulse, Smile, Timer } from "lucide-react";
import { Link } from "@/lib/router";
import { Panel, ToneIcon, useTx, type Tone } from "@/components/student/kit";
import type { IndicatorId, StressIndicator, StressLevel } from "@/lib/wellbeing";
import { cn } from "@/lib/utils";

type Props = {
  overall: { level: StressLevel; driver: IndicatorId | null };
  indicators: StressIndicator[];
  sleep: number;
  onSleepChange: (hours: number) => void;
};

const levelStyle: Record<StressLevel, string> = { low: "bg-success-soft text-success", moderate: "bg-tone-amber-soft text-tone-amber", high: "bg-critical-soft text-destructive" };
const segment: Record<StressLevel, string> = { low: "bg-success", moderate: "bg-tone-amber", high: "bg-destructive" };
const icon: Record<IndicatorId, typeof Smile> = { mood: Smile, deadlines: CalendarClock, workload: Timer, sleep: Bed };
const tone: Record<IndicatorId, Tone> = { mood: "pink", deadlines: "amber", workload: "violet", sleep: "blue" };
const order: StressLevel[] = ["low", "moderate", "high"];

/** Stress indicators: a transparent estimate from mood, deadlines, planned workload and sleep. Not a diagnosis. */
export function StressIndicators({ overall, indicators, sleep, onSleepChange }: Props) {
  const { tx } = useTx();
  const level: Record<StressLevel, string> = { low: tx("Low", "منخفض"), moderate: tx("Moderate", "متوسط"), high: tx("High", "مرتفع") };
  const name: Record<IndicatorId, string> = { mood: tx("Mood this week", "المزاج هذا الأسبوع"), deadlines: tx("Deadlines (due soon + overdue)", "المواعيد (قريبة + متأخرة)"), workload: tx("Planned study this week", "المذاكرة المخططة هذا الأسبوع"), sleep: tx("Sleep last night", "النوم الليلة الماضية") };
  const driverText = overall.driver
    ? tx(`Mostly driven by: ${name[overall.driver].toLowerCase()}.`, `السبب الأبرز: ${name[overall.driver]}.`)
    : tx("Nothing stands out right now. Keep your routine.", "لا شيء بارز حالياً. حافظ على روتينك.");

  return (
    <Panel>
      <div className="flex flex-wrap items-center gap-3">
        <ToneIcon icon={Gauge} tone="violet" />
        <div className="min-w-0 flex-1">
          <h2 className="text-xl font-bold tracking-tight">{tx("Stress indicators", "مؤشرات الضغط")}</h2>
          <p className="text-sm text-muted-foreground">{tx("A simple estimate from your sample data — not a diagnosis.", "تقدير بسيط من بياناتك النموذجية — وليس تشخيصاً.")}</p>
        </div>
        <span className={cn("rounded-full px-4 py-1.5 text-sm font-bold", levelStyle[overall.level])} aria-live="polite">{tx("Overall", "الإجمالي")}: {level[overall.level]}</span>
      </div>

      <div className="mt-4 flex gap-1" role="img" aria-label={`${tx("Overall stress", "الضغط الإجمالي")}: ${level[overall.level]}`}>
        {order.map((l, i) => <span key={l} className={cn("h-2.5 flex-1 rounded-full", i <= order.indexOf(overall.level) ? segment[overall.level] : "bg-muted")} />)}
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{driverText}</p>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {indicators.map((i) => (
          <li key={i.id} className="flex items-center gap-3 rounded-2xl border border-border bg-muted/40 p-3">
            <ToneIcon icon={icon[i.id]} tone={tone[i.id]} />
            <div className="min-w-0 flex-1"><p className="truncate text-sm font-semibold">{name[i.id]}</p><p className="text-lg font-extrabold leading-tight" dir="ltr">{i.value}</p></div>
            <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-bold", levelStyle[i.level])}>{level[i.level]}</span>
          </li>
        ))}
      </ul>

      <div className="mt-4 rounded-2xl bg-muted/50 p-3">
        <label htmlFor="sleep-hours" className="flex flex-wrap items-center justify-between gap-2 text-sm font-semibold">
          <span>{tx("How many hours did you sleep last night?", "كم ساعة نمت الليلة الماضية؟")}</span>
          <output className="font-bold text-primary" dir="ltr">{sleep}h</output>
        </label>
        <input id="sleep-hours" type="range" min={3} max={10} step={0.5} value={sleep} onChange={(e) => onSleepChange(Number(e.target.value))} className="mt-2 w-full accent-[var(--primary)]" />
      </div>

      {overall.level !== "low" && (
        <div className="mt-4 rounded-2xl bg-primary-soft p-4 text-sm">
          <p className="flex items-center gap-2 font-bold text-primary"><HeartPulse className="h-4 w-4" />{tx("What may help", "ما قد يساعدك")}</p>
          <ul className="mt-2 list-disc space-y-1 ps-5">
            <li>{tx("Carry forward or reschedule sessions you can't fit — ", "انقل أو أعد جدولة الجلسات التي لا تتسع — ")}<Link to="/planner" className="font-semibold text-primary hover:underline">{tx("open the planner", "افتح المخطط")}</Link></li>
            <li>{tx("Talk it through with the supportive assistant — ", "تحدث مع المساعد الداعم — ")}<Link to="/wellbeing-assistant" className="font-semibold text-primary hover:underline">{tx("start a chat", "ابدأ محادثة")}</Link></li>
            <li>{tx("If stress feels too heavy, your university counselling centre is free and confidential.", "إذا بدا الضغط ثقيلاً، فمركز الإرشاد في جامعتك مجاني وسري.")}</li>
          </ul>
        </div>
      )}
    </Panel>
  );
}
