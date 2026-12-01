"use client";

import { useMemo, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { AlertTriangle, CalendarClock, ChevronLeft, ChevronRight, Clock, CornerDownRight, Flag, Link2, Pencil, Plus, Target, NotebookPen, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { EmptyState, Meter, Panel, SectionHeading, useTx } from "@/components/student/kit";
import { usePlanner } from "@/components/student/usePlanner";
import { useTasks } from "@/components/tasks/useTasks";
import { PlannerHero } from "@/components/planner/PlannerHero";
import { Link } from "@/lib/router";
import { DEMO_DAY_INDEX } from "@/lib/demo-clock";
import { applySessionToTask, conflictIds, durationMin, findClash, sessionsForWeek, studyHours, toMin, unfinished } from "@/lib/planner";
import { courseById, courses, resources, type Session } from "@/lib/student-demo";
import { taskText } from "@/lib/tasks";
import { cn } from "@/lib/utils";

const days = { en: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"] };
const kindStyle = { class: "border-tone-blue/30 bg-tone-blue-soft text-tone-blue", session: "border-primary/30 bg-primary-soft text-primary", due: "border-destructive/30 bg-critical-soft text-destructive" } as const;
type Kind = Session["kind"];
type Form = { id: string | null; title: string; day: number; start: string; end: string; course: string; taskId: string };
const emptyForm: Form = { id: null, title: "", day: 1, start: "18:00", end: "19:00", course: "cs410", taskId: "" };

export function PlannerPage() {
  const { tx, ui } = useTx();
  const { state, add, patch, replace, remove, carry } = usePlanner();
  const { tasks, upsert } = useTasks();
  const [week, setWeek] = useState(0);
  const [hidden, setHidden] = useState<Kind[]>([]);
  const [open, setOpen] = useState<string | null>(null);
  const [form, setForm] = useState<Form | null>(null);
  const [error, setError] = useState("");

  const all = useMemo(() => sessionsForWeek(state, week), [state, week]);
  const shown = all.filter((s) => !hidden.includes(s.kind));
  const clashing = useMemo(() => conflictIds(all), [all]);
  const pending = unfinished(all).length;
  const current = open ? all.find((s) => s.id === open) ?? null : null;
  const taskById = (id?: string) => (id ? tasks.find((t) => t.id === id) : undefined);

  const label = week === 0 ? tx("This week · Nov 22 – 28", "هذا الأسبوع · 22 – 28 نوفمبر") : week === 1 ? tx("Next week · Nov 29 – Dec 5", "الأسبوع القادم · 29 نوفمبر – 5 ديسمبر") : tx("Last week · Nov 15 – 21", "الأسبوع الماضي · 15 – 21 نوفمبر");
  const kindLabel: Record<Kind, string> = { class: tx("Class", "محاضرة"), session: tx("Study session", "جلسة مذاكرة"), due: tx("Due date", "موعد تسليم") };

  const openNew = () => { setForm({ ...emptyForm }); setError(""); };
  const openEdit = (s: Session) => { setOpen(null); setForm({ id: s.id, title: s.title[ui], day: s.day, start: s.start, end: s.end, course: s.course, taskId: s.taskId ?? "" }); setError(""); };

  const pickTask = (taskId: string) => {
    const task = taskById(taskId);
    const course = task?.course ? courses.find((c) => task.course?.startsWith(c.code))?.id : undefined;
    setForm((f) => (f ? { ...f, taskId, ...(course ? { course } : {}), ...(task && !f.title.trim() ? { title: taskText(task, ui).title } : {}) } : f));
  };

  const save = () => {
    if (!form) return;
    if (!form.title.trim()) return setError(tx("Give the session a title.", "أضف عنواناً للجلسة."));
    if (toMin(form.end) <= toMin(form.start)) return setError(tx("End time must be after the start time.", "يجب أن يكون وقت الانتهاء بعد البداية."));
    const clash = findClash(all.filter((s) => s.id !== form.id), form);
    const title = { en: form.title.trim(), ar: form.title.trim() };
    const existing = form.id ? all.find((s) => s.id === form.id) : undefined;
    if (form.id && existing) {
      replace({ id: existing.id, day: form.day, start: form.start, end: form.end, course: form.course, kind: existing.kind, title: form.title.trim() === existing.title[ui] ? existing.title : title, ...(existing.done ? { done: true } : {}), ...(form.taskId ? { taskId: form.taskId } : {}) });
    } else {
      add(week, { id: `new-${Date.now()}`, day: form.day, start: form.start, end: form.end, course: form.course, title, kind: "session", ...(form.taskId ? { taskId: form.taskId } : {}) });
    }
    setForm(null);
    toast[clash ? "warning" : "success"](clash ? tx(`Saved — overlaps with "${clash.title.en}".`, `حُفظت — تتعارض مع «${clash.title.ar}».`) : form.id ? tx("Session updated.", "تم تحديث الجلسة.") : tx("Study session added to your week.", "أُضيفت جلسة المذاكرة لأسبوعك."));
  };

  const toggleDone = (s: Session) => {
    const finished = !s.done;
    patch(s.id, { done: finished });
    const task = taskById(s.taskId);
    if (task) upsert(applySessionToTask(task, durationMin(s), finished));
    setOpen(null);
    toast.success(finished ? (task ? tx(`Nice work! ${durationMin(s)} min added to "${taskText(task, "en").title}".`, `أحسنت! أُضيفت ${durationMin(s)} دقيقة إلى «${taskText(task, "ar").title}».`) : tx("Nice work! Session completed.", "أحسنت! اكتملت الجلسة.")) : tx("Marked as not done.", "أُعيدت كغير مكتملة."));
  };

  const removeSession = (s: Session) => {
    remove(s.id);
    setOpen(null);
    toast(tx("Session removed.", "حُذفت الجلسة."), { action: { label: tx("Undo", "تراجع"), onClick: () => add(week, s) } });
  };

  const carryOn = () => {
    const moved = carry(week, week + 1);
    if (moved === 0) { toast(tx("Those sessions are already planned for next week.", "هذه الجلسات مخططة بالفعل للأسبوع القادم.")); return; }
    setWeek(week + 1);
    toast.success(tx(`${moved} unfinished ${moved === 1 ? "session" : "sessions"} carried forward.`, `نُقلت ${moved} ${moved === 1 ? "جلسة غير مكتملة" : "جلسات غير مكتملة"}.`));
  };

  const goals = [
    { id: "hours", text: tx("Study 8 hours", "ذاكر 8 ساعات"), value: Math.min(100, Math.round((studyHours(sessionsForWeek(state, 0)).done / 8) * 100)), note: tx(`${studyHours(sessionsForWeek(state, 0)).done}h of 8h done`, `أُنجز ${studyHours(sessionsForWeek(state, 0)).done} من 8 ساعات`) },
    { id: "dp", text: tx("Finish DP problem set", "أنهِ تمارين البرمجة الديناميكية"), value: taskById("homework-late")?.progress ?? 0, note: tx("Linked task: Late homework", "المهمة المرتبطة: الواجب المتأخر"), to: "homework-late" },
    { id: "quiz", text: tx("Prepare quiz notes", "جهّز ملخص الاختبار"), value: taskById("db-quiz-revision")?.progress ?? 0, note: tx("Linked task: Database quiz revision", "المهمة المرتبطة: مراجعة اختبار قواعد البيانات"), to: "db-quiz-revision" },
  ];
  const linkable = tasks.filter((t) => t.status !== "Completed" || t.id === form?.taskId);

  return (
    <>
      <PlannerHero />
      <div className="flex min-w-0 flex-col gap-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" aria-label={tx("Previous week", "الأسبوع السابق")} onClick={() => setWeek((w) => Math.max(-1, w - 1))} disabled={week === -1}><ChevronLeft className="h-4 w-4 rtl:-scale-x-100" /></Button>
            <p className="min-w-52 text-center font-bold" aria-live="polite">{label}</p>
            <Button variant="outline" size="icon" aria-label={tx("Next week", "الأسبوع التالي")} onClick={() => setWeek((w) => Math.min(1, w + 1))} disabled={week === 1}><ChevronRight className="h-4 w-4 rtl:-scale-x-100" /></Button>
            {week !== 0 && <Button variant="ghost" className="rounded-full" onClick={() => setWeek(0)}>{tx("Today", "اليوم")}</Button>}
            {clashing.size > 0 && <p className="flex items-center gap-1.5 rounded-full bg-tone-amber-soft px-3 py-1.5 text-xs font-semibold text-tone-amber"><AlertTriangle className="h-3.5 w-3.5" />{tx(`${clashing.size} conflicts`, `${clashing.size} تعارضات`)}</p>}
          </div>
          <div role="group" aria-label={tx("Show or hide item types", "إظهار أو إخفاء أنواع العناصر")} className="flex flex-wrap gap-2 text-xs font-semibold">
            {(["class", "session", "due"] as const).map((k) => {
              const on = !hidden.includes(k);
              return <button key={k} type="button" aria-pressed={on} onClick={() => setHidden((h) => (on ? [...h, k] : h.filter((x) => x !== k)))} className={cn("rounded-full border px-3 py-1 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40", on ? kindStyle[k] : "border-border bg-card text-muted-foreground line-through opacity-70")}>{kindLabel[k]}</button>;
            })}
          </div>
        </div>

        {week < 1 && pending > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-tone-amber-soft px-4 py-3 text-sm text-tone-amber">
            <p className="flex items-center gap-2 font-semibold"><CornerDownRight className="h-4 w-4 rtl:-scale-x-100" />{tx(`${pending} unfinished study ${pending === 1 ? "session" : "sessions"} this ${week === 0 ? "week" : "week (last week)"}.`, `${pending} ${pending === 1 ? "جلسة مذاكرة غير مكتملة" : "جلسات مذاكرة غير مكتملة"} في هذا الأسبوع.`)}</p>
            <Button variant="outline" size="sm" className="rounded-full bg-card text-foreground" onClick={carryOn}>{tx("Carry forward to next week", "انقلها للأسبوع التالي")}</Button>
          </div>
        )}

        {shown.length === 0 ? (
          <EmptyState icon={CalendarClock} title={tx("Nothing to show", "لا يوجد ما يُعرض")} body={hidden.length > 0 ? tx("All item types are hidden. Turn one back on above.", "جميع أنواع العناصر مخفية. أعد تفعيل نوع واحد من الأعلى.") : tx("This week is empty. Add a study session to get started.", "هذا الأسبوع فارغ. أضف جلسة مذاكرة للبدء.")}
            action={
              <>
                <Button onClick={openNew}><Plus className="h-4 w-4" />{tx("Add session", "أضف جلسة")}</Button>
                {hidden.length > 0 && <Button variant="outline" onClick={() => setHidden([])}>{tx("Show everything", "أظهر الكل")}</Button>}
              </>
            } />
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
            {days[ui].map((d, i) => {
              const list = shown.filter((s) => s.day === i).sort((a, b) => toMin(a.start) - toMin(b.start));
              const today = i === DEMO_DAY_INDEX && week === 0;
              return (
                <div key={d} className={cn("min-h-40 rounded-2xl border border-border bg-card p-3 shadow-card", today && "ring-2 ring-primary")}>
                  <p className="mb-2 flex justify-between text-sm font-bold">{d}{today && <span className="text-xs text-primary">{tx("Today", "اليوم")}</span>}</p>
                  <div className="space-y-2">
                    {list.length === 0 && <p className="text-xs text-muted-foreground">{tx("Free", "فارغ")}</p>}
                    {list.map((s) => (
                      <button key={s.id} type="button" onClick={() => setOpen(s.id)} className={cn("w-full rounded-xl border p-2 text-start text-xs transition hover:shadow-card focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40", kindStyle[s.kind], s.kind === "due" && "border-dashed", s.done && "opacity-60")}>
                        <span className="flex items-center gap-1 font-bold" dir="ltr">{s.kind === "due" ? <Flag className="h-3 w-3" /> : <Clock className="h-3 w-3" />}{s.kind === "due" ? s.start : `${s.start}–${s.end}`}{s.taskId && <Link2 className="ms-auto h-3 w-3" aria-label={tx("Linked to a task", "مرتبطة بمهمة")} />}{clashing.has(s.id) && <AlertTriangle className={cn("h-3 w-3 text-tone-amber", !s.taskId && "ms-auto")} aria-label={tx("Overlaps another item", "تتعارض مع عنصر آخر")} />}</span>
                        <span className={cn("mt-0.5 block font-semibold text-foreground", s.done && "line-through")}>{s.title[ui]}</span>
                        <span className="text-muted-foreground">{courseById(s.course)?.code}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <Panel>
          <SectionHeading title={tx("Weekly goals", "أهداف الأسبوع")} />
          <div className="mt-3 grid gap-3 md:grid-cols-3">
            {goals.map((g) => (
              <div key={g.id} className="rounded-2xl bg-muted/50 p-3">
                <p className="flex items-center gap-2 text-sm font-semibold"><Target className="h-4 w-4 text-primary" />{g.text}<span className="ms-auto text-xs font-bold text-muted-foreground">{g.value}%</span></p>
                <Meter value={g.value} className="mt-2" />
                <p className="mt-1.5 text-xs text-muted-foreground">{g.to ? <Link to="/academic-tasks" search={{ task: g.to }} className="hover:text-primary hover:underline">{g.note}</Link> : g.note}</p>
              </div>
            ))}
          </div>
        </Panel>

        {/* Session details dialog */}
        <DialogPrimitive.Root open={!!current} onOpenChange={(o) => !o && setOpen(null)}>
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-navy/45 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
            <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[46rem] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[2rem] border border-border bg-background shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 focus:outline-none">
              {current && (() => {
                const task = taskById(current.taskId);
                return <>
                  <div className="relative flex items-center gap-4 border-b border-border bg-card px-5 py-5 md:px-8">
                    <div className="pointer-events-none absolute inset-0 bg-modal-wave" />
                    <span className="relative hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-pill sm:flex"><NotebookPen className="h-7 w-7" strokeWidth={1.75} /></span>
                    <div className="relative min-w-0 flex-1 pe-10">
                      <DialogPrimitive.Title className="text-2xl font-bold tracking-tight">{current.title[ui]}</DialogPrimitive.Title>
                      <DialogPrimitive.Description dir="auto" className="mt-0.5 text-[0.9375rem] text-muted-foreground">{days[ui][current.day]} · {current.start}{current.kind !== "due" && `–${current.end}`} · {courseById(current.course)?.name[ui]}</DialogPrimitive.Description>
                    </div>
                    <DialogPrimitive.Close aria-label={tx("Close session details", "إغلاق تفاصيل الجلسة")} className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-card transition-colors hover:text-primary sm:end-6 sm:top-6"><X className="h-5 w-5" /></DialogPrimitive.Close>
                  </div>
                  <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5 md:px-8">
                    {clashing.has(current.id) && <p className="flex items-center gap-2 rounded-xl bg-tone-amber-soft p-3 text-sm font-semibold text-tone-amber"><AlertTriangle className="h-4 w-4 shrink-0" />{tx("This overlaps with another item. Consider moving it.", "تتعارض مع عنصر آخر. فكّر في نقلها.")}</p>}
                    {task && <div className="rounded-2xl border border-border bg-muted/40 p-4 text-sm">
                      <p className="flex items-center gap-2 font-bold"><Link2 className="h-4 w-4 text-primary" />{tx("Linked task", "المهمة المرتبطة")}</p>
                      <p className="mt-1 font-semibold">{taskText(task, ui).title}</p>
                      <div className="mt-2 flex items-center gap-2"><Meter value={task.progress} className="flex-1" /><span className="text-xs font-bold">{task.progress}%</span></div>
                      <p className="mt-1 text-xs text-muted-foreground">{tx(`${task.actualMinutes} of ${task.estimatedMinutes} min logged`, `سُجّلت ${task.actualMinutes} من ${task.estimatedMinutes} دقيقة`)}</p>
                      <Link to="/academic-tasks" search={{ task: task.id }} className="mt-2 inline-block font-semibold text-primary hover:underline">{tx("Open task", "افتح المهمة")}</Link>
                    </div>}
                    {(() => {
                      const linked = resources.filter((r) => courseById(current.course)?.skills.includes(r.skill)).slice(0, 2);
                      return linked.length > 0 && <div className="rounded-2xl border border-border p-4 text-sm">
                        <p className="font-bold">{tx("Study resources", "مصادر المذاكرة")}</p>
                        <ul className="mt-1 space-y-1">{linked.map((r) => <li key={r.id}><Link to="/resources" className="font-semibold text-primary hover:underline">{r.title[ui]}</Link></li>)}</ul>
                      </div>;
                    })()}
                  </div>
                  <div className="flex flex-col-reverse gap-3 border-t border-border bg-card px-5 py-4 sm:flex-row sm:justify-end md:px-8">
                    {current.kind === "session" && <Button variant="outline" className="h-11 rounded-full text-destructive" onClick={() => removeSession(current)}>{tx("Remove", "حذف")}</Button>}
                    {current.kind === "session" && <Button variant="outline" className="h-11 rounded-full" onClick={() => openEdit(current)}><Pencil className="h-4 w-4" />{tx("Edit", "تعديل")}</Button>}
                    {current.kind === "session" && <Button className="h-11 rounded-full" onClick={() => toggleDone(current)}>{current.done ? tx("Mark not done", "غير مكتملة") : tx("Mark done", "تم")}</Button>}
                    {current.kind !== "session" && <DialogPrimitive.Close asChild><Button className="h-11 rounded-full">{tx("Close", "إغلاق")}</Button></DialogPrimitive.Close>}
                  </div>
                </>;
              })()}
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>

        {/* New / edit session dialog */}
        <DialogPrimitive.Root open={!!form} onOpenChange={(o) => !o && setForm(null)}>
          <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-navy/45 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
            <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[46rem] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[2rem] border border-border bg-background shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 focus:outline-none">
              {form && <form onSubmit={(e) => { e.preventDefault(); save(); }} className="flex min-h-0 flex-1 flex-col">
                <div className="relative flex items-center gap-4 border-b border-border bg-card px-5 py-5 md:px-8">
                  <div className="pointer-events-none absolute inset-0 bg-modal-wave" />
                  <span className="relative hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-pill sm:flex"><NotebookPen className="h-7 w-7" strokeWidth={1.75} /></span>
                  <div className="relative min-w-0 flex-1 pe-10">
                    <DialogPrimitive.Title className="text-2xl font-bold tracking-tight">{form.id ? tx("Edit study session", "تعديل جلسة المذاكرة") : tx("New study session", "جلسة مذاكرة جديدة")}</DialogPrimitive.Title>
                    <DialogPrimitive.Description className="mt-0.5 text-[0.9375rem] text-muted-foreground">{tx("Times in Riyadh time (GMT+3).", "الأوقات بتوقيت الرياض (GMT+3).")}</DialogPrimitive.Description>
                  </div>
                  <DialogPrimitive.Close aria-label={tx("Close session form", "إغلاق نموذج الجلسة")} className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-card transition-colors hover:text-primary sm:end-6 sm:top-6"><X className="h-5 w-5" /></DialogPrimitive.Close>
                </div>
                <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5 md:px-8">
                  <div>
                    <p className="mb-1.5 font-semibold">{tx("Linked task (optional)", "المهمة المرتبطة (اختياري)")}</p>
                    <select aria-label={tx("Linked task (optional)", "المهمة المرتبطة (اختياري)")} className="h-12 w-full rounded-xl border border-input bg-card px-4 shadow-card focus:border-primary-glow focus:outline-none focus:ring-2 focus:ring-ring/30" value={form.taskId} onChange={(e) => pickTask(e.target.value)}>
                      <option value="">{tx("No linked task", "بدون مهمة مرتبطة")}</option>
                      {linkable.map((t) => <option key={t.id} value={t.id}>{taskText(t, ui).title}</option>)}
                    </select>
                  </div>
                  <div>
                    <p className="mb-1.5 font-semibold">{tx("Title", "العنوان")}<span className="ms-0.5 text-destructive">*</span></p>
                    <label className={cn("flex h-12 items-center gap-3 rounded-xl border border-input bg-card px-4 shadow-card focus-within:border-primary-glow focus-within:ring-2 focus-within:ring-ring/30", error && "border-destructive")}>
                      <Pencil className="h-5 w-5 shrink-0 text-muted-foreground" />
                      <Input
                        aria-label={tx("Title", "العنوان")}
                        dir="auto"
                        value={form.title}
                        onChange={(e) => setForm({ ...form, title: e.target.value })}
                        placeholder={tx("e.g. Review graphs", "مثال: مراجعة المخططات")}
                        className="w-full bg-transparent placeholder:text-muted-foreground focus:outline-none"
                      />
                    </label>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div><p className="mb-1.5 font-semibold">{tx("Day", "اليوم")}</p><select aria-label={tx("Day", "اليوم")} className="h-12 w-full rounded-xl border border-input bg-card px-4 shadow-card focus:border-primary-glow focus:outline-none focus:ring-2 focus:ring-ring/30" value={form.day} onChange={(e) => setForm({ ...form, day: Number(e.target.value) })}>{days[ui].map((d, i) => <option key={d} value={i}>{d}</option>)}</select></div>
                    <div><p className="mb-1.5 font-semibold">{tx("Course", "المقرر")}</p><select aria-label={tx("Course", "المقرر")} className="h-12 w-full rounded-xl border border-input bg-card px-4 shadow-card focus:border-primary-glow focus:outline-none focus:ring-2 focus:ring-ring/30" value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })}>{courses.filter((c) => c.status === "active").map((c) => <option key={c.id} value={c.id}>{c.code} {c.name[ui]}</option>)}</select></div>
                    <div><p className="mb-1.5 font-semibold">{tx("Start", "البداية")}</p><Input aria-label={tx("Start", "البداية")} type="time" value={form.start} onChange={(e) => setForm({ ...form, start: e.target.value })} className="h-12 rounded-xl bg-card px-4 shadow-card" /></div>
                    <div><p className="mb-1.5 font-semibold">{tx("End", "النهاية")}</p><Input aria-label={tx("End", "النهاية")} type="time" value={form.end} onChange={(e) => setForm({ ...form, end: e.target.value })} className="h-12 rounded-xl bg-card px-4 shadow-card" /></div>
                  </div>
                  {error && <p role="alert" className="rounded-xl bg-critical-soft px-4 py-3 text-sm font-semibold text-destructive">{error}</p>}
                </div>
                <div className="flex flex-col-reverse gap-3 border-t border-border bg-card px-5 py-4 sm:flex-row sm:justify-end md:px-8">
                  <DialogPrimitive.Close asChild><Button type="button" variant="outline" className="h-11 rounded-full px-6">{tx("Cancel", "إلغاء")}</Button></DialogPrimitive.Close>
                  <Button type="submit" className="h-11 rounded-full px-7">{tx("Save session", "احفظ الجلسة")}</Button>
                </div>
              </form>}
            </DialogPrimitive.Content>
          </DialogPrimitive.Portal>
        </DialogPrimitive.Root>
      </div>
    </>
  );
}