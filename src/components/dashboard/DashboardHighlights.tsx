"use client";

import { AlertTriangle, ArrowRight, BookOpen, FolderKanban, HeartPulse, Map as MapIcon, TrendingUp } from "lucide-react";
import { Link } from "@/lib/router";
import { Meter, Panel, ToneIcon, useTx, type Tone } from "@/components/student/kit";
import { useCourseProgress, useSkills } from "@/components/student/useStudentState";
import { useTasks } from "@/components/tasks/useTasks";
import { useProjects } from "@/components/projects/useProjects";
import { usePathProgress } from "@/components/paths/usePathProgress";
import { DEMO_NOW } from "@/lib/demo-clock";
import { isOverdue, taskText } from "@/lib/tasks";
import { courses, levelNames } from "@/lib/student-demo";
import { pathProgress, samplePaths } from "@/lib/paths";
import { projectText } from "@/lib/projects";
import { DEFAULT_WELLBEING, sanitizeWellbeing, type WellbeingState } from "@/lib/wellbeing";
import { usePersistentState } from "@/lib/persist";
import { useI18n } from "@/lib/i18n";

const faces = ["😞", "😕", "😐", "🙂", "😄"];

function Heading({ icon, tone, title, to, cta }: { icon: typeof BookOpen; tone: Tone; title: string; to: string; cta: string }) {
  return (
    <div className="flex items-center gap-3">
      <ToneIcon icon={icon} tone={tone} />
      <h2 className="min-w-0 flex-1 text-xl font-bold tracking-tight">{title}</h2>
      <Link to={to} className="inline-flex shrink-0 items-center gap-1 text-sm font-bold text-primary hover:underline">{cta}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" /></Link>
    </div>
  );
}

const rowLink = "flex items-center gap-3 rounded-xl p-2 hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40";

/**
 * Dashboard widgets required by the plan (row 01) beyond the existing greeting, overview, tasks and study chart:
 * overdue tasks, enrolled-course snapshot, skills, learning-path progress, project highlights and wellbeing. Gamification stays in the existing "For you" strip.
 * Every number is read from the same hooks as its destination page, so the dashboard and the pages never disagree.
 */
export function DashboardHighlights() {
  const { tx, ui } = useTx();
  const { locale } = useI18n();
  const { tasks } = useTasks();
  const { progressOf } = useCourseProgress();
  const { skills } = useSkills();
  const { progress: paths } = usePathProgress();
  const { projects } = useProjects();
  const [mood] = usePersistentState<WellbeingState>("beacon.wellbeing.v1", DEFAULT_WELLBEING, sanitizeWellbeing);

  const overdue = tasks.filter((t) => t.status !== "Completed" && isOverdue(t, DEMO_NOW)).slice(0, 3);
  const active = courses.filter((c) => c.status === "active");
  const gaps = [...skills].sort((a, b) => b.target - b.level - (a.target - a.level)).slice(0, 3);
  const started = samplePaths.filter((p) => pathProgress(paths, p.id) > 0 && pathProgress(paths, p.id) < 100);
  const pathRows = (started.length ? started : samplePaths.filter((p) => p.recommended)).slice(0, 2);
  const highlighted = [...projects].filter((p) => p.featured || p.status === "In progress").slice(0, 2);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Panel>
          <Heading icon={AlertTriangle} tone="pink" title={tx("Overdue tasks", "مهام متأخرة")} to="/academic-tasks" cta={tx("Open tasks", "افتح المهام")} />
          {overdue.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">{tx("Nothing is overdue. Nice work!", "لا توجد مهام متأخرة. أحسنت!")}</p>
          ) : (
            <ul className="mt-3 space-y-1">
              {overdue.map((t) => (
                <li key={t.id}>
                  <Link to="/academic-tasks" search={{ task: t.id }} className={rowLink}>
                    <span className="min-w-0 flex-1"><span className="block font-semibold">{taskText(t, locale).title}</span><span className="text-xs text-critical">{tx("Overdue", "متأخرة")}</span></span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground rtl:-scale-x-100" />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel>
          <Heading icon={BookOpen} tone="blue" title={tx("My courses", "مقرراتي")} to="/courses" cta={tx("All courses", "كل المقررات")} />
          <ul className="mt-3 space-y-1">
            {active.map((c) => (
              <li key={c.id}>
                <Link to="/courses/$courseId" params={{ courseId: c.id }} className={rowLink}>
                  <span className="min-w-0 flex-1"><span className="flex justify-between gap-2 text-sm"><span className="truncate font-semibold">{c.name[ui]}</span><span className="font-bold">{progressOf(c.id)}%</span></span><Meter className="mt-1.5" tone={c.tone} value={progressOf(c.id)} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <Heading icon={TrendingUp} tone="violet" title={tx("Skills to grow", "مهارات للتطوير")} to="/skills" cta={tx("All skills", "كل المهارات")} />
          <ul className="mt-3 space-y-1">
            {gaps.map((s) => (
              <li key={s.id}>
                <Link to="/skills" className={rowLink}>
                  <span className="min-w-0 flex-1"><span className="flex justify-between gap-2 text-sm"><span className="truncate font-semibold">{s.name[ui]}</span><span className="text-muted-foreground">{levelNames[s.level]?.[ui]} → {levelNames[s.target]?.[ui]}</span></span><Meter className="mt-1.5" value={(s.level / s.target) * 100} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <div className="grid grid-cols-1 gap-5 xl:grid-cols-3">
        <Panel>
          <Heading icon={MapIcon} tone="amber" title={tx("Learning path progress", "تقدم مسار التعلّم")} to="/learning-paths" cta={tx("All paths", "كل المسارات")} />
          <ul className="mt-3 space-y-1">
            {pathRows.map((p) => (
              <li key={p.id}>
                <Link to="/learning-paths" className={rowLink}>
                  <span className="min-w-0 flex-1"><span className="flex justify-between gap-2 text-sm"><span className="truncate font-semibold">{p.title[ui]}</span><span className="font-bold">{pathProgress(paths, p.id)}%</span></span><Meter className="mt-1.5" tone="amber" value={pathProgress(paths, p.id)} /></span>
                </Link>
              </li>
            ))}
          </ul>
        </Panel>

        <Panel>
          <Heading icon={FolderKanban} tone="green" title={tx("Project highlights", "أبرز المشاريع")} to="/projects" cta={tx("All projects", "كل المشاريع")} />
          {highlighted.length === 0 ? (
            <p className="mt-4 rounded-2xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">{tx("No projects yet. Start one from the Projects page.", "لا توجد مشاريع بعد. ابدأ مشروعاً من صفحة المشاريع.")}</p>
          ) : (
            <ul className="mt-3 space-y-1">
              {highlighted.map((p) => (
                <li key={p.id}>
                  <Link to="/projects" search={{ project: p.id }} className={rowLink}>
                    <span className="min-w-0 flex-1"><span className="flex justify-between gap-2 text-sm"><span className="truncate font-semibold">{projectText(p, locale).title}</span><span className="font-bold">{p.progress}%</span></span><Meter className="mt-1.5" tone="green" value={p.progress} /></span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </Panel>

        <Panel>
          <Heading icon={HeartPulse} tone="pink" title={tx("Wellbeing", "العافية")} to="/wellbeing" cta={tx("Check in", "سجّل حالتك")} />
          <div className="mt-3 rounded-2xl bg-muted/50 p-3 text-sm">
            {mood.today > 0
              ? <p><span className="me-2 text-xl">{faces[mood.today - 1]}</span>{tx("You checked in today. Take a small break when you need one.", "سجّلت حالتك اليوم. خذ استراحة صغيرة عند الحاجة.")}</p>
              : <p>{tx("How are you feeling today? A quick check-in takes a few seconds.", "كيف تشعر اليوم؟ التسجيل السريع يستغرق ثوانٍ.")}</p>}
          </div>
        </Panel>
      </div>
    </>
  );
}
