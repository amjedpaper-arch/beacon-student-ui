"use client";

import { useMemo, useState } from "react";
import { Link } from "@/lib/router";
import { Bot, Footprints, HeartHandshake, HeartPulse, Moon, Phone, Trash2, Wind, Droplets } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Panel, SampleNote, ToneIcon, useTx, type Tone } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { WellbeingArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { StressIndicators } from "@/components/student/StressIndicators";
import { usePlanner } from "@/components/student/usePlanner";
import { useTasks } from "@/components/tasks/useTasks";
import { usePersistentState } from "@/lib/persist";
import { DEMO_NOW } from "@/lib/demo-clock";
import { sessionsForWeek, studyHours } from "@/lib/planner";
import { moodHistory, todayLabel } from "@/lib/student-demo";
import { averageMood } from "@/lib/student-logic";
import { taskStats } from "@/lib/tasks";
import { DEFAULT_WELLBEING, overallStress, sanitizeWellbeing, stressIndicators, type WellbeingState } from "@/lib/wellbeing";
import { cn } from "@/lib/utils";

const faces = ["😞", "😕", "😐", "🙂", "😄"];
const selfCare: { id: string; icon: typeof Wind; tone: Tone; en: string; ar: string; den: string; dar: string }[] = [
  { id: "breath", icon: Wind, tone: "blue", en: "Box breathing", ar: "التنفس المربع", den: "4 min · breathe in 4, hold 4, out 4, hold 4", dar: "4 دقائق · شهيق 4، حبس 4، زفير 4، حبس 4" },
  { id: "walk", icon: Footprints, tone: "green", en: "Short walk", ar: "مشي قصير", den: "10 min away from screens", dar: "10 دقائق بعيداً عن الشاشات" },
  { id: "water", icon: Droplets, tone: "violet", en: "Hydrate", ar: "اشرب الماء", den: "A glass of water before your next session", dar: "كوب ماء قبل جلستك القادمة" },
  { id: "sleep", icon: Moon, tone: "amber", en: "Wind down", ar: "استعد للنوم", den: "No screens 30 min before bed", dar: "بدون شاشات قبل النوم بنصف ساعة" },
];

export function WellbeingPage() {
  const { tx, ui, formatDate } = useTx();
  const { t } = useI18n();
  const [data, setData] = usePersistentState<WellbeingState>("beacon.wellbeing.v1", DEFAULT_WELLBEING, sanitizeWellbeing);
  const [text, setText] = useState("");
  const { tasks } = useTasks();
  const planner = usePlanner();

  const today = data.today;
  const patch = (p: Partial<WellbeingState>) => setData((d) => ({ ...d, ...p }));
  const moods = useMemo(() => [...moodHistory.map((m) => m.mood as number), ...(today > 0 ? [today] : [])], [today]);
  const stats = taskStats(tasks, DEMO_NOW);
  const planned = studyHours(sessionsForWeek(planner.state, 0)).planned;
  const indicators = stressIndicators({ moods, dueSoon: stats.dueSoon, overdue: stats.overdue, plannedStudyHours: planned, sleepHours: data.sleep });
  const overall = overallStress(indicators);

  return (
    <ArtHero icon={HeartPulse} eyebrow={t("hero.wellbeing.eyebrow")} title={tx("How are you today?", "كيف حالك اليوم؟")} subtitle={tx("Check in, reflect, and take small breaks that help.", "سجّل حالتك، تأمّل، وخذ استراحات صغيرة مفيدة.")} artwork={<WellbeingArt />}
      actions={<Button asChild className="rounded-full"><Link to="/wellbeing-assistant"><Bot className="h-4 w-4" />{tx("Talk to the assistant", "تحدث مع المساعد")}</Link></Button>}>
      <SampleNote>{tx("Sample data for this preview. Your check-ins stay in this browser only. This page is not medical or clinical advice.", "بيانات نموذجية لهذه المعاينة. تبقى تسجيلاتك في هذا المتصفح فقط. هذه الصفحة ليست نصيحة طبية أو علاجية.")}</SampleNote>

      <Panel>
        <p className="mb-3 font-bold">{tx("Today's check-in", "تسجيل اليوم")}</p>
        <div className="flex gap-2">{faces.map((f, i) => <button key={f} type="button" aria-pressed={today === i + 1} aria-label={tx(`Mood ${i + 1} of 5`, `المزاج ${i + 1} من 5`)} onClick={() => { patch({ today: i + 1 }); toast.success(tx("Check-in saved in this browser.", "حُفظ تسجيلك في هذا المتصفح.")); }} className={cn("flex-1 rounded-2xl border py-3 text-2xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40", today === i + 1 ? "scale-105 border-primary bg-primary-soft" : "border-border hover:border-primary-glow")}>{f}</button>)}</div>
        {today > 0 && today <= 2 && <p className="mt-3 rounded-2xl bg-primary-soft p-3 text-sm">{tx("Sorry today feels hard. A self-care activity below or a chat with the assistant may help.", "نأسف أن اليوم صعب. قد يساعدك نشاط عناية ذاتية أدناه أو التحدث مع المساعد.")}</p>}
      </Panel>

      <StressIndicators overall={overall} indicators={indicators} sleep={data.sleep} onSleepChange={(h) => patch({ sleep: h })} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <p className="mb-3 font-bold">{tx("This week", "هذا الأسبوع")} <span className="font-normal text-muted-foreground">· {tx("average", "المتوسط")} {averageMood(moods)}/5</span></p>
          <div className="flex h-40 items-end gap-2">
            {[...moodHistory.map((m) => ({ day: m.day, mood: m.mood as number })), { day: todayLabel, mood: today }].map((m) => (
              <div key={m.day.en} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span className="text-sm">{m.mood > 0 ? faces[m.mood - 1] : "·"}</span>
                <div className={cn("w-full rounded-t-xl", m.mood > 0 ? "bg-deep-btn" : "border border-dashed border-border")} style={{ height: m.mood > 0 ? `${m.mood * 18}%` : "8%" }} />
                <span className="text-xs text-muted-foreground">{m.day[ui]}</span>
              </div>
            ))}
          </div>
          {today === 0 && <p className="mt-2 text-xs text-muted-foreground">{tx("Today's bar appears after you check in.", "يظهر عمود اليوم بعد تسجيل حالتك.")}</p>}
        </Panel>
        <Panel>
          <p className="mb-3 font-bold">{tx("Self-care activities", "أنشطة العناية الذاتية")} <span className="font-normal text-muted-foreground">· {data.selfCare.length}/{selfCare.length}</span></p>
          <ul className="space-y-2">
            {selfCare.map((s) => {
              const d = data.selfCare.includes(s.id);
              return (
                <li key={s.id}>
                  <button type="button" aria-pressed={d} onClick={() => patch({ selfCare: d ? data.selfCare.filter((y) => y !== s.id) : [...data.selfCare, s.id] })} className={cn("flex w-full items-center gap-3 rounded-2xl border p-3 text-start transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40", d ? "border-success bg-success-soft" : "border-border hover:border-primary-glow")}>
                    <ToneIcon icon={s.icon} tone={s.tone} />
                    <span className="min-w-0 flex-1"><span className={cn("block font-semibold", d && "line-through")}>{ui === "ar" ? s.ar : s.en}</span><span className="text-sm text-muted-foreground">{ui === "ar" ? s.dar : s.den}</span></span>
                  </button>
                </li>
              );
            })}
          </ul>
        </Panel>
      </div>

      <Panel>
        <p className="font-bold">{tx("Reflection journal", "يوميات التأمل")}</p>
        <p className="text-sm text-muted-foreground">{tx("What went well today? What's on your mind?", "ما الذي سار جيداً اليوم؟ بماذا تفكر؟")}</p>
        <Textarea className="mt-3" rows={3} value={text} onChange={(e) => setText(e.target.value)} aria-label={tx("Journal entry", "تدوينة")} />
        <Button className="mt-3 rounded-full" disabled={!text.trim()} onClick={() => { patch({ journal: [{ id: crypto.randomUUID(), text: text.trim(), mood: today, at: new Date().toISOString() }, ...data.journal] }); setText(""); toast.success(tx("Entry added in this browser.", "أضيفت التدوينة في هذا المتصفح.")); }}>{tx("Add entry", "أضف تدوينة")}</Button>
        {data.journal.length === 0 ? (
          <p className="mt-4 rounded-2xl border border-dashed border-border px-4 py-5 text-center text-sm text-muted-foreground">{tx("No entries yet. Writing a few lines can help you notice patterns.", "لا توجد تدوينات بعد. كتابة بضعة أسطر قد تساعدك على ملاحظة الأنماط.")}</p>
        ) : (
          <ul className="mt-4 space-y-2">{data.journal.map((e) => (
            <li key={e.id} className="flex items-start gap-3 rounded-2xl bg-muted/50 p-3">
              <span className="text-xl">{e.mood ? faces[e.mood - 1] : "📝"}</span>
              <div className="min-w-0 flex-1"><p className="whitespace-pre-wrap text-sm">{e.text}</p><p className="mt-1 text-xs text-muted-foreground">{formatDate(e.at, true)}</p></div>
              <button type="button" aria-label={tx("Delete entry", "احذف التدوينة")} onClick={() => patch({ journal: data.journal.filter((y) => y.id !== e.id) })} className="rounded-lg p-1.5 text-muted-foreground hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"><Trash2 className="h-4 w-4" /></button>
            </li>))}</ul>
        )}
      </Panel>

      <Panel className="flex flex-col gap-3 border-primary-glow sm:flex-row sm:items-center">
        <ToneIcon icon={HeartHandshake} tone="pink" className="h-12 w-12" />
        <div className="flex-1"><p className="font-bold">{tx("Talk to a real person", "تحدث مع شخص حقيقي")}</p><p className="text-sm text-muted-foreground">{tx("Your university counselling centre is free and confidential. In an emergency call 937 or 911.", "مركز الإرشاد في جامعتك مجاني وسري. في الطوارئ اتصل بـ 937 أو 911.")}</p></div>
        <Button asChild variant="outline" className="rounded-full"><a href="tel:937"><Phone className="h-4 w-4" />937</a></Button>
      </Panel>
    </ArtHero>
  );
}
