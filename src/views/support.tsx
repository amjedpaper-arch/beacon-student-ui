"use client";

import { useState } from "react";
import { BookOpen, CalendarClock, Brain, PenLine, Send, Sparkles, TrendingDown, TrendingUp, Users, LifeBuoy } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Meter, Panel, SampleNote, ToneIcon, useTx, type Tone } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { SupportArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { ImprovementPlan } from "@/components/student/ImprovementPlan";
import { usePlanner } from "@/components/student/usePlanner";
import { useTasks } from "@/components/tasks/useTasks";
import { useCourseProgress } from "@/components/student/useStudentState";
import { usePersistentState } from "@/lib/persist";
import { useNavigate } from "@/lib/router";
import { EMPTY_STEP_IDS, buildPlan, findDifficulties, sanitizeStepIds, type PlanStep } from "@/lib/improvement-plan";
import { suggestSlot, sessionsForWeek } from "@/lib/planner";
import { courses } from "@/lib/student-demo";
import { DEMO_DAY_INDEX } from "@/lib/demo-clock";
import { cn } from "@/lib/utils";


type Cat = "course" | "planning" | "writing" | "exam" | "peer";
const CATS: { id: Cat; icon: typeof BookOpen; tone: Tone; en: string; ar: string; den: string; dar: string }[] = [
  { id: "course", icon: BookOpen, tone: "violet", en: "Course content", ar: "محتوى المقرر", den: "Stuck on a topic or assignment", dar: "متعثر في موضوع أو واجب" },
  { id: "planning", icon: CalendarClock, tone: "blue", en: "Study planning", ar: "تخطيط المذاكرة", den: "Build a realistic weekly plan", dar: "ابنِ خطة أسبوعية واقعية" },
  { id: "writing", icon: PenLine, tone: "green", en: "Academic writing", ar: "الكتابة الأكاديمية", den: "Reports, citations and structure", dar: "التقارير والاقتباس والبنية" },
  { id: "exam", icon: Brain, tone: "amber", en: "Exam preparation", ar: "الاستعداد للاختبارات", den: "Revision strategy and practice", dar: "استراتيجية المراجعة والتدريب" },
  { id: "peer", icon: Users, tone: "pink", en: "Peer study groups", ar: "مجموعات المذاكرة", den: "Find classmates to study with", dar: "اعثر على زملاء للمذاكرة" },
];

const tutorReplies: Record<Cat, { en: string; ar: string }> = {
  course: { en: "Let's break it down: which part of the topic first stopped making sense? Try explaining it in one sentence and I'll help fill the gap.", ar: "لنقسّمها: أي جزء من الموضوع توقف عن الوضوح أولاً؟ حاول شرحه بجملة واحدة وسأساعدك في سد الفجوة." },
  planning: { en: "Try 3 focused 45-minute blocks a day, hardest course first, and keep one evening free each week for catch-up.", ar: "جرّب 3 فترات مركّزة مدة كل منها 45 دقيقة يومياً، ابدأ بأصعب مقرر، واترك مساءً واحداً كل أسبوع للتعويض." },
  writing: { en: "Start with a one-line thesis, then outline 3 sections that each prove part of it. Write the introduction last.", ar: "ابدأ بأطروحة من سطر واحد، ثم خطط لثلاثة أقسام يثبت كل منها جزءاً منها. اكتب المقدمة في النهاية." },
  exam: { en: "Use active recall: close your notes and write everything you remember, then check gaps. Space it over 3 days.", ar: "استخدم الاسترجاع النشط: أغلق ملاحظاتك واكتب كل ما تتذكره، ثم راجع الفجوات. وزّعها على 3 أيام." },
  peer: { en: "Two classmates in CS340 are also preparing for the quiz. A 1-hour group session tomorrow could help everyone.", ar: "اثنان من زملائك في CS340 يستعدان للاختبار أيضاً. جلسة جماعية لساعة غداً قد تفيد الجميع." },
};

const difficulties = findDifficulties(courses);
const planSteps = buildPlan(difficulties);
const sanitizeSteps = (v: unknown) => sanitizeStepIds(v, planSteps);

export function SupportPage() {
  const { tx, ui, formatDate } = useTx();
  const { t } = useI18n();
  const navigate = useNavigate();
  const planner = usePlanner();
  const { tasks } = useTasks();
  const { progressOf } = useCourseProgress();
  const [doneSteps, setDoneSteps] = usePersistentState("beacon.improvement-plan.v1", EMPTY_STEP_IDS, sanitizeSteps);
  const [cat, setCat] = useState<Cat>("course");
  const [course, setCourse] = useState(courses[0]?.id ?? "");
  const [msg, setMsg] = useState("");
  const [chat, setChat] = useState<{ from: "me" | "tutor"; text: string }[]>([
    { from: "tutor", text: tx("Hi! I'm your practice tutor. Pick a help category and ask me anything.", "مرحباً! أنا مدرّسك التدريبي. اختر فئة المساعدة واسألني أي شيء.") },
  ]);
  const [draft, setDraft] = useState("");
  const active = courses.filter((c) => c.status === "active");
  const send = () => {
    if (!draft.trim()) return;
    const r = tutorReplies[cat];
    setChat((c) => [...c, { from: "me", text: draft.trim() }, { from: "tutor", text: r[ui] }]);
    setDraft("");
  };

  const openTaskFor = (courseId: string) => {
    const code = courses.find((x) => x.id === courseId)?.code;
    return code ? tasks.find((t) => t.status !== "Completed" && t.course?.startsWith(code)) : undefined;
  };
  const planCourses = difficulties.map((d) => {
    const c = courses.find((x) => x.id === d.courseId);
    const task = openTaskFor(d.courseId);
    return {
      id: d.courseId,
      code: c?.code ?? d.courseId,
      name: c?.name[ui] ?? d.courseId,
      focusTopic: c?.topics.find((t) => t.id === d.focusTopicId)?.title[ui] ?? null,
      dueNote: task?.dueAt ? tx(`Next deadline: ${formatDate(task.dueAt)}`, `الموعد القادم: ${formatDate(task.dueAt)}`) : null,
    };
  });
  const toggleStep = (id: string) => setDoneSteps((d) => (d.includes(id) ? d.filter((x) => x !== id) : [...d, id]));
  const schedule = (step: PlanStep) => {
    const course = planCourses.find((c) => c.id === step.courseId);
    const thisWeek = sessionsForWeek(planner.state, 0);
    const slot = suggestSlot(thisWeek, step.minutes, [DEMO_DAY_INDEX, 5, 6].filter((d, i, a) => a.indexOf(d) === i));
    const week = slot ? 0 : 1;
    const found = slot ?? suggestSlot(sessionsForWeek(planner.state, 1), step.minutes, [0, 1, 2, 3, 4]);
    if (!found) { toast.error(tx("No free evening slot found. Free up some time in the planner first.", "لا توجد فترة مسائية فارغة. أفرغ وقتاً في المخطط أولاً.")); return; }
    const title = step.kind === "review" ? tx(`Review: ${course?.focusTopic ?? course?.code}`, `مراجعة: ${course?.focusTopic ?? course?.code}`) : tx(`Practice: ${course?.code}`, `تدريب: ${course?.code}`);
    const task = openTaskFor(step.courseId);
    planner.add(week, { id: `plan-${step.id}-${Date.now()}`, ...found, title: { en: title, ar: title }, course: step.courseId, kind: "session", ...(task ? { taskId: task.id } : {}) });
    toast.success(tx(`Added to the planner (${week === 0 ? "this week" : "next week"}).`, `أُضيفت للمخطط (${week === 0 ? "هذا الأسبوع" : "الأسبوع القادم"}).`), { action: { label: tx("Open planner", "افتح المخطط"), onClick: () => void navigate({ to: "/planner" }) } });
  };
  const askHelp = (step: PlanStep) => {
    setCat("course");
    setCourse(step.courseId);
    const c = planCourses.find((x) => x.id === step.courseId);
    setMsg(tx(`I'm falling behind in ${c?.code}${c?.focusTopic ? ` and need help with "${c.focusTopic}"` : ""}.`, `أتأخر في ${c?.code}${c?.focusTopic ? ` وأحتاج مساعدة في «${c.focusTopic}»` : ""}.`));
    document.getElementById("help")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <ArtHero icon={LifeBuoy} eyebrow={t("hero.support.eyebrow")} title={tx("Get study help", "احصل على مساعدة دراسية")} subtitle={tx("Choose what you need, see where to focus, and ask for help.", "اختر ما تحتاجه، واعرف أين تركّز، واطلب المساعدة.")} artwork={<SupportArt />}>
      <SampleNote />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
        {CATS.map((c) => (
          <button key={c.id} type="button" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}
            className={cn("flex flex-col items-start gap-3 rounded-3xl border bg-card p-4 text-start shadow-card transition-all hover:-translate-y-0.5", cat === c.id ? "border-primary ring-2 ring-primary/20" : "border-border hover:border-primary-glow")}>
            <ToneIcon icon={c.icon} tone={c.tone} />
            <span><span className="block font-bold">{ui === "ar" ? c.ar : c.en}</span><span className="text-sm text-muted-foreground">{ui === "ar" ? c.dar : c.den}</span></span>
          </button>
        ))}
      </div>

      <ImprovementPlan difficulties={difficulties.map((d) => ({ ...d, progress: progressOf(d.courseId) }))} steps={planSteps} courses={planCourses} doneIds={doneSteps} onToggle={toggleStep} onSchedule={schedule} onAskHelp={askHelp} />

      <div className="grid gap-6 lg:grid-cols-2">
        <Panel>
          <h2 className="text-xl font-bold tracking-tight">{tx("Performance insights", "مؤشرات الأداء")}</h2>
          <ul className="mt-4 space-y-4">
            {active.map((c) => {
              const progress = progressOf(c.id);
              const low = progress < 50;
              return (
                <li key={c.id}>
                  <div className="mb-1.5 flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold"><span dir="ltr">{c.code}</span> · {c.name[ui]}</span>
                    <span className={cn("inline-flex items-center gap-1 font-bold", low ? "text-destructive" : "text-success")}>
                      {low ? <TrendingDown className="h-4 w-4" /> : <TrendingUp className="h-4 w-4" />}{progress}%
                    </span>
                  </div>
                  <Meter value={progress} tone={c.tone} />
                </li>
              );
            })}
          </ul>
          <div className="mt-5 rounded-2xl bg-primary-soft p-4 text-sm">
            <p className="flex items-center gap-2 font-bold text-primary"><Sparkles className="h-4 w-4" />{tx("Suggested study plan", "خطة مذاكرة مقترحة")}</p>
            <ul className="mt-2 list-disc space-y-1 ps-5">
              <li>{tx("Add two 45-min sessions for Database Systems before Sunday's quiz.", "أضف جلستين مدة كل منهما 45 دقيقة لقواعد البيانات قبل اختبار الأحد.")}</li>
              <li>{tx("Review Machine Learning lecture 6 with active recall.", "راجع المحاضرة 6 في تعلّم الآلة بالاسترجاع النشط.")}</li>
              <li>{tx("Keep Algorithms on maintenance: one practice problem a day.", "حافظ على الخوارزميات: مسألة تدريبية واحدة يومياً.")}</li>
            </ul>
          </div>
        </Panel>

        <Panel className="flex flex-col">
          <h2 className="text-xl font-bold tracking-tight">{tx("Practice tutor", "المدرّس التدريبي")}</h2>
          <p className="text-sm text-muted-foreground">{tx("Pre-written tips for this preview — not a real tutor.", "نصائح مكتوبة مسبقاً لهذه المعاينة — ليس مدرساً حقيقياً.")}</p>
          <div className="mt-3 flex max-h-72 min-h-48 flex-1 flex-col gap-2 overflow-y-auto rounded-2xl bg-muted/50 p-3" aria-live="polite">
            {chat.map((m, i) => (
              <p key={i} className={cn("max-w-[85%] rounded-2xl px-3.5 py-2 text-sm", m.from === "me" ? "self-end bg-primary text-primary-foreground" : "self-start bg-card shadow-card")}>{i === 0 ? tx("Hi! I'm your practice tutor. Pick a help category and ask me anything.", "مرحباً! أنا مدرّسك التدريبي. اختر فئة المساعدة واسألني أي شيء.") : m.text}</p>
            ))}
          </div>
          <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); send(); }}>
            <input value={draft} onChange={(e) => setDraft(e.target.value)} aria-label={tx("Message the tutor", "راسل المدرّس")} placeholder={tx("Ask a question…", "اطرح سؤالاً…")} className="h-11 min-w-0 flex-1 rounded-full border border-border bg-card px-4 text-sm focus:border-primary-glow focus:outline-none" />
            <Button type="submit" size="icon" className="h-11 w-11 rounded-full" disabled={!draft.trim()} aria-label={tx("Send", "إرسال")}><Send className="h-4 w-4 rtl:-scale-x-100" /></Button>
          </form>
        </Panel>
      </div>

      <Panel>
        <h2 className="text-xl font-bold tracking-tight">{tx("Request help from a person", "اطلب مساعدة من شخص")}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold">{tx("Course", "المقرر")}
            <select value={course} onChange={(e) => setCourse(e.target.value)} className="mt-1 h-10 w-full rounded-xl border border-border bg-card px-3">
              {active.map((c) => <option key={c.id} value={c.id}>{c.code} · {c.name[ui]}</option>)}
            </select>
          </label>
          <p className="text-sm font-semibold">{tx("Category", "الفئة")}<span className="mt-1 flex h-10 items-center rounded-xl bg-muted px-3 font-normal">{(() => { const c = CATS.find((x) => x.id === cat); return ui === "ar" ? c?.ar : c?.en; })()}</span></p>
        </div>
        <label htmlFor="help" className="mt-3 mb-1 block text-sm font-semibold">{tx("What do you need help with?", "بماذا تحتاج مساعدة؟")}</label>
        <Textarea id="help" rows={4} value={msg} onChange={(e) => setMsg(e.target.value)} />
        {msg.length > 0 && msg.trim().length < 10 && <p className="mt-1 text-sm text-destructive">{tx("Please write at least 10 characters.", "اكتب 10 أحرف على الأقل.")}</p>}
        <Button className="mt-3 rounded-full" disabled={msg.trim().length < 10} onClick={() => { setMsg(""); toast.success(tx("Request noted for this visit.", "سُجّل طلبك لهذه الزيارة.")); }}>{tx("Request help", "اطلب المساعدة")}</Button>
      </Panel>
    </ArtHero>
  );
}
