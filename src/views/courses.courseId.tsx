"use client";

import { useMemo, useState } from "react";
import { useParams } from "next/navigation";
import { Link } from "@/lib/router";
import { ArrowLeft, BookOpen, CalendarDays, CheckCircle2, Circle, Clock, Lock, PlayCircle, SquareCheckBig, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PremiumDialog, PremiumDialogBody, PremiumDialogContent, PremiumDialogFooter, PremiumDialogHeader } from "@/components/ui/premium-dialog";
import { EmptyState, Meter, Panel, ProgressRing, SectionHeading, ToneIcon, useTx } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { CourseArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { useCourseProgress } from "@/components/student/useStudentState";
import { useTasks } from "@/components/tasks/useTasks";
import { applyDoneTopics } from "@/lib/course-progress";
import { courseById, resources, skillName, type Course, type Topic } from "@/lib/student-demo";
import { courseName, taskText, type TaskStatus } from "@/lib/tasks";


export function CourseDetail() {
  const { tx } = useTx();
  const { t } = useI18n();
  const { courseId } = useParams<{ courseId: string }>();
  const course = courseById(courseId);
  if (!course) {
    return (
      <ArtHero icon={GraduationCap} eyebrow={t("hero.course.eyebrow")} title={tx("Course not found", "المقرر غير موجود")} subtitle={tx("This course link is not part of the sample data.", "رابط هذا المقرر ليس ضمن البيانات النموذجية.")} artwork={<CourseArt />}>
        <EmptyState icon={BookOpen} title={tx("We couldn't find that course", "تعذّر العثور على هذا المقرر")} body={tx("Go back to the list and open one of your courses.", "ارجع إلى القائمة وافتح أحد مقرراتك.")} action={<Button asChild variant="outline"><Link to="/courses"><ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />{tx("All courses", "كل المقررات")}</Link></Button>} />
      </ArtHero>
    );
  }
  return <CourseWorkspace course={course} />;
}

const statusLabel = (s: TaskStatus, ui: "en" | "ar") => ({ "Not started": ["Not started", "لم تبدأ"], "In progress": ["In progress", "قيد التنفيذ"], Completed: ["Completed", "مكتملة"], Cancelled: ["Cancelled", "ملغاة"] } as Record<string, [string, string]>)[s]?.[ui === "ar" ? 1 : 0] ?? s;

function CourseWorkspace({ course }: { course: Course }) {
  const { tx, ui } = useTx();
  const { t } = useI18n();
  const { done: doneIds, complete, progressOf } = useCourseProgress();
  const { tasks: allTasks } = useTasks();
  const topics = useMemo(() => applyDoneTopics(course.topics, doneIds), [course, doneIds]);
  const [open, setOpen] = useState<Topic | null>(null);
  const done = topics.filter((t) => t.status === "done").length;
  const progress = progressOf(course.id);
  const tasks = allTasks.filter((t) => t.course?.startsWith(course.code));
  const recs = resources.filter((r) => course.skills.includes(r.skill));
  const markComplete = (tp: Topic) => {
    complete(tp.id);
    setOpen(null); toast.success(tx("Topic marked complete — progress updated.", "تم إكمال الموضوع — تحدّث التقدم."));
  };
  const icon = { done: CheckCircle2, current: PlayCircle, todo: Circle, locked: Lock } as const;
  return (
    <ArtHero icon={GraduationCap} eyebrow={t("hero.course.eyebrow")} title={course.name[ui]} subtitle={`${course.instructor[ui]} · ${course.schedule[ui]}`}
      artwork={<CourseArt />} actions={<Button asChild variant="outline"><Link to="/courses"><ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />{tx("All courses", "كل المقررات")}</Link></Button>}>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="flex items-center gap-4 lg:col-span-2">
          <ProgressRing value={progress} size={84} />
          <div className="min-w-0"><p className="text-lg font-bold">{tx("Course progress", "تقدم المقرر")}</p><p className="text-muted-foreground">{done}/{topics.length} {tx("topics completed", "مواضيع مكتملة")} · {course.credits} {tx("credits", "ساعات")}</p>
            <div className="mt-2 flex flex-wrap gap-1.5">{course.skills.map((s) => <Link key={s} to="/skills" className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary">{skillName(s, ui)}</Link>)}</div></div>
        </Panel>
        <Panel className="flex flex-col gap-2">
          <p className="font-bold">{tx("Quick actions", "إجراءات سريعة")}</p>
          <Button asChild variant="outline" className="justify-start"><Link to="/planner"><CalendarDays className="h-4 w-4" />{tx("Plan a study session", "خطط لجلسة مذاكرة")}</Link></Button>
          <Button asChild variant="outline" className="justify-start"><Link to="/academic-tasks"><SquareCheckBig className="h-4 w-4" />{tx("View course tasks", "عرض مهام المقرر")}</Link></Button>
        </Panel>
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        <Panel className="lg:col-span-2">
          <SectionHeading title={tx("Topics", "المواضيع")} subtitle={tx("Open a topic to study it and mark it complete.", "افتح موضوعاً لمذاكرته ثم أكمله.")} />
          <ol className="mt-4 space-y-2">
            {topics.map((tp, i) => { const Icon = icon[tp.status]; return (
              <li key={tp.id}>
                <button type="button" disabled={tp.status === "locked"} onClick={() => setOpen(tp)} className="flex w-full items-center gap-3 rounded-2xl border border-border p-3 text-start transition hover:border-primary/40 disabled:opacity-60">
                  <Icon className={tp.status === "done" ? "h-5 w-5 text-success" : tp.status === "current" ? "h-5 w-5 text-primary" : "h-5 w-5 text-muted-foreground"} />
                  <span className="min-w-0 flex-1"><span className="block font-semibold">{i + 1}. {tp.title[ui]}</span><span className="text-xs text-muted-foreground"><Clock className="me-1 inline h-3 w-3" />{tp.minutes} {tx("min", "د")}</span></span>
                  <span className="text-xs font-bold text-muted-foreground">{{ done: tx("Done", "مكتمل"), current: tx("Up next", "التالي"), todo: tx("To do", "لاحقاً"), locked: tx("Locked", "مقفل") }[tp.status]}</span>
                </button>
              </li>); })}
          </ol>
        </Panel>
        <div className="flex flex-col gap-4">
          <Panel>
            <SectionHeading title={tx("Linked tasks", "المهام المرتبطة")} />
            {tasks.length ? <ul className="mt-3 space-y-2">{tasks.slice(0, 4).map((t) => <li key={t.id}><Link to="/academic-tasks" className="block rounded-xl bg-muted/50 p-3 text-sm font-semibold hover:bg-accent">{taskText(t, ui).title}<span className="block text-xs font-normal text-muted-foreground">{courseName(t.course ?? "", ui)} · {statusLabel(t.status, ui)}</span></Link></li>)}</ul>
              : <p className="mt-3 text-sm text-muted-foreground">{tx("No tasks linked to this course yet.", "لا توجد مهام مرتبطة بهذا المقرر بعد.")}</p>}
          </Panel>
          <Panel>
            <SectionHeading title={tx("Resources", "المصادر")} />
            <ul className="mt-3 space-y-2">{(recs.length ? recs : resources.slice(0, 2)).map((r) => <li key={r.id}><Link to="/resources" className="flex items-center gap-3 rounded-xl p-2 hover:bg-accent"><ToneIcon icon={BookOpen} tone="blue" className="h-9 w-9" /><span className="text-sm font-semibold">{r.title[ui]}</span></Link></li>)}</ul>
          </Panel>
        </div>
      </div>
      <PremiumDialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <PremiumDialogContent>
          {open && <>
            <PremiumDialogHeader icon={BookOpen} closeLabel={tx("Close", "إغلاق")} title={open.title[ui]} description={`${course.name[ui]} · ${open.minutes} ${tx("min", "د")}`} />
            <PremiumDialogBody className="space-y-3 text-sm">
              <p>{tx("Key ideas, worked examples and a short practice set for this topic.", "الأفكار الأساسية وأمثلة محلولة وتمارين قصيرة لهذا الموضوع.")}</p>
              <Meter value={open.status === "done" ? 100 : 35} />
            </PremiumDialogBody>
            <PremiumDialogFooter>
              <Button variant="outline" className="h-11 rounded-full px-6" onClick={() => setOpen(null)}>{tx("Close", "إغلاق")}</Button>
              {open.status !== "done" && course.status === "active" && <Button className="h-11 rounded-full bg-deep-btn px-7 shadow-pill" onClick={() => markComplete(open)}><CheckCircle2 className="h-4 w-4" />{tx("Mark complete", "تم الإكمال")}</Button>}
            </PremiumDialogFooter>
          </>}
        </PremiumDialogContent>
      </PremiumDialog>
    </ArtHero>
  );
}
