"use client";

import { useState } from "react";
import { Link } from "@/lib/router";
import { ArrowRight, BookOpen, CalendarDays, Check, CheckCircle2, ChevronDown, Info, LayoutGrid, Plus, Search, User, X } from "lucide-react";
import { CoursesHero } from "@/components/courses/CoursesHero";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { EmptyState, ToneIcon, useTx } from "@/components/student/kit";
import { useCourseProgress } from "@/components/student/useStudentState";
import { courses, type Course } from "@/lib/student-demo";


type Tab = "active" | "completed" | "available";

export function CoursesPage() {
  const { tx, ui } = useTx();
  const { progressOf } = useCourseProgress();
  const [tab, setTab] = useState<Tab>("active");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"progress" | "name">("progress");
  const [enrolled, setEnrolled] = useState<string[]>([]);
  const [confirm, setConfirm] = useState<Course | null>(null);
  const status = (c: Course): Tab => (enrolled.includes(c.id) ? "active" : c.status);
  const list = courses
    .filter((c) => status(c) === tab && `${c.code} ${c.name.en} ${c.name.ar}`.toLowerCase().includes(q.toLowerCase()))
    .sort((a, b) => (sort === "name" ? a.name[ui].localeCompare(b.name[ui]) : progressOf(b.id) - progressOf(a.id)));
  const tabs: { id: Tab; label: string; icon: typeof BookOpen }[] = [
    { id: "active", label: tx("In progress", "قيد الدراسة"), icon: BookOpen },
    { id: "completed", label: tx("Completed", "مكتملة"), icon: CheckCircle2 },
    { id: "available", label: tx("Catalog", "الدليل"), icon: LayoutGrid },
  ];
  const pillBtn = "inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-4 text-[0.9375rem] font-semibold shadow-card transition-colors hover:border-primary-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/40";
  return (
    <>
      <CoursesHero title={tx("My Courses", "مقرراتي")} subtitle={tx("Fall 2026 · track every course, topic and linked task in one place.", "خريف 2026 · تابع كل مقرر وموضوع ومهمة مرتبطة في مكان واحد.")} />

      <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
        <div className="flex flex-wrap gap-2 sm:gap-3" role="group" aria-label={tx("Course status", "حالة المقرر")}>
          {tabs.map(({ id, label, icon: Icon }) => {
            const on = tab === id;
            const count = courses.filter((c) => status(c) === id).length;
            return (
              <button key={id} type="button" onClick={() => setTab(id)} aria-pressed={on}
                className={cn("inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold transition-colors sm:h-12 sm:gap-3 sm:px-6 sm:text-[1.0625rem]",
                  on ? "border-transparent bg-deep-btn text-primary-foreground shadow-pill" : "border-border bg-card text-foreground shadow-card hover:border-primary-glow")}>
                <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
                {label}
                <span className={cn("rounded-full px-2 text-xs", on ? "bg-primary-foreground/20" : "bg-muted text-muted-foreground")}>{count}</span>
              </button>
            );
          })}
        </div>
        <button type="button" onClick={() => { setQ(""); setTab("available"); }}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-3 self-start rounded-full bg-primary-btn px-7 text-[1.0625rem] font-semibold text-primary-foreground shadow-pill transition-transform hover:-translate-y-0.5 xl:ms-auto">
          <Plus className="h-5 w-5" strokeWidth={2.5} />
          {tx("Join a course", "سجّل في مقرر")}
        </button>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card/70 p-2.5 shadow-card sm:flex-row sm:items-center">
        <label className="flex h-11 min-w-0 shrink-0 sm:flex-1 items-center gap-3 rounded-xl border border-border bg-card px-4 shadow-card transition-colors focus-within:border-primary-glow focus-within:ring-2 focus-within:ring-ring/30 lg:max-w-[54rem]">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx("Search by course name or code", "ابحث باسم المقرر أو رمزه")} aria-label={tx("Search courses", "ابحث في المقررات")}
            className="w-full min-w-0 bg-transparent text-[1rem] placeholder:text-muted-foreground focus:outline-none [&::-webkit-search-cancel-button]:hidden" />
          {q && <button type="button" onClick={() => setQ("")} aria-label={tx("Clear search", "مسح البحث")} className="rounded-full p-1 text-muted-foreground hover:text-foreground"><X className="h-4 w-4" /></button>}
        </label>
        <DropdownMenu>
          <DropdownMenuTrigger className={cn(pillBtn, "w-full justify-between sm:ms-auto sm:w-auto")}>
            <span className="truncate">{sort === "progress" ? tx("Sort: progress", "ترتيب: التقدم") : tx("Sort: name", "ترتيب: الاسم")}</span>
            <ChevronDown className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            {(["progress", "name"] as const).map((s) => (
              <DropdownMenuItem key={s} onSelect={() => setSort(s)} className="justify-between">
                {s === "progress" ? tx("Progress", "التقدم") : tx("Name", "الاسم")}
                {sort === s && <Check className="h-4 w-4 text-primary" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {list.length === 0 ? (
        <EmptyState icon={BookOpen} title={tx("No courses here", "لا توجد مقررات")} body={tx("Try another search or open the catalog to join a course.", "جرّب بحثاً آخر أو افتح الدليل للتسجيل في مقرر.")}
          action={<Button variant="outline" onClick={() => { setQ(""); setTab("available"); }}>{tx("Open catalog", "افتح الدليل")}</Button>} />
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 xl:grid-cols-3">
          {list.map((c) => {
            const avail = status(c) === "available";
            return (
              <article key={c.id} className={cn("group relative flex flex-col rounded-3xl border bg-card p-5 shadow-card transition-all animate-fade-up hover:-translate-y-0.5 hover:shadow-pill sm:p-6",
                status(c) === "active" ? "border-primary-glow ring-1 ring-primary-glow/40" : "border-border hover:border-primary-glow/60")}>
                <div className="flex items-start justify-between gap-2">
                  <ToneIcon icon={BookOpen} tone={c.tone} className="h-12 w-12" />
                  {c.grade && !avail
                    ? <span className="inline-flex h-8 items-center rounded-lg bg-success-soft px-3 text-sm font-bold text-success">{c.grade}</span>
                    : <span className="inline-flex h-8 items-center rounded-lg bg-primary-soft px-3 text-sm font-semibold text-primary" dir="ltr">{c.credits} {tx("cr", "س")}</span>}
                </div>
                <p className="mt-3 text-xs font-bold tracking-wide text-muted-foreground" dir="ltr">{c.code}</p>
                <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{c.name[ui]}</h2>
                <p className="mt-1.5 line-clamp-2 text-[1rem] leading-snug text-muted-foreground">{c.description[ui]}</p>
                <div className="mt-4 rounded-2xl bg-muted p-4">
                  <div className="flex gap-3">
                    <User className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="text-[0.875rem] text-muted-foreground">{tx("Instructor", "المحاضر")}</p>
                      <p className="text-[0.9375rem] font-bold">{c.instructor[ui]}</p>
                    </div>
                  </div>
                  <div className="mt-3 flex gap-3">
                    <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                    <div className="min-w-0">
                      <p className="text-[0.875rem] text-muted-foreground">{tx("Schedule", "الجدول")}</p>
                      <p className="text-[0.9375rem] font-bold">{c.schedule[ui]}</p>
                    </div>
                  </div>
                </div>
                {!avail && (
                  <>
                    <div className="mt-5 flex items-center justify-between text-[1.0625rem]"><span>{tx("Progress", "التقدم")}</span><span className="font-bold">{progressOf(c.id)}%</span></div>
                    <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-primary-soft"><div className="h-full rounded-full bg-progress transition-all" style={{ width: `${progressOf(c.id)}%` }} /></div>
                  </>
                )}
                <div className="mt-auto flex items-center gap-3 pt-6">
                  {avail ? (
                    <button type="button" onClick={() => setConfirm(c)} className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-btn-soft-border bg-btn-soft px-5 text-[1.0625rem] font-semibold text-btn-soft-foreground transition-colors hover:border-btn-soft-foreground sm:px-6">
                      <Plus className="h-5 w-5" />{tx("Enroll", "سجّل")}
                    </button>
                  ) : status(c) === "completed" ? (
                    <span className="inline-flex h-11 items-center gap-2 rounded-full bg-success-soft px-5 text-[1.0625rem] font-semibold text-success sm:px-6"><CheckCircle2 className="h-5 w-5" />{tx("Completed", "مكتمل")}</span>
                  ) : (
                    <Link to="/courses/$courseId" params={{ courseId: c.id }} className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-continue-btn px-5 text-[1.0625rem] font-semibold text-primary-foreground shadow-pill transition-transform hover:-translate-y-0.5 sm:px-6">
                      {tx("Open workspace", "افتح المقرر")}<ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
                    </Link>
                  )}
                  <Link to="/courses/$courseId" params={{ courseId: c.id }} aria-label={tx(`Details for ${c.name.en}`, `تفاصيل ${c.name.ar}`)} title={tx("Details", "التفاصيل")}
                    className="ms-auto flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-card transition-colors hover:border-primary-glow hover:text-primary">
                    <Info className="h-5 w-5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
      <AlertDialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{tx("Enroll in", "التسجيل في")} {confirm?.name[ui]}?</AlertDialogTitle>
            <AlertDialogDescription>{tx("This is a demo — it adds the course to your list for this visit only.", "هذه معاينة — تضيف المقرر لقائمتك خلال هذه الزيارة فقط.")}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>{tx("Cancel", "إلغاء")}</AlertDialogCancel>
            <AlertDialogAction onClick={() => { if (confirm) { setEnrolled((e) => [...e, confirm.id]); setTab("active"); toast.success(tx("Enrolled! The course is now in progress.", "تم التسجيل! المقرر الآن قيد الدراسة.")); } }}>{tx("Confirm", "تأكيد")}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
