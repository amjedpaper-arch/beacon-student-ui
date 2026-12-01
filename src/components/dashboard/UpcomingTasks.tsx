import { useRef, useState } from "react";
import { Link } from "@/lib/router";
import { ArrowRight, CalendarDays, Check, PartyPopper } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { DEMO_NOW } from "@/lib/demo-clock";
import { courseName, taskText, upcomingTasks, type AcademicTask, type TaskPriority } from "@/lib/tasks";
import { useTasks } from "@/components/tasks/useTasks";
import { IconTile } from "./IconTile";
import { useI18n } from "@/lib/i18n";

const priorityStyles: Record<TaskPriority, string> = {
  Low: "bg-muted text-muted-foreground",
  High: "bg-high-soft text-high",
  Medium: "bg-medium-soft text-medium",
  Critical: "bg-critical-soft text-critical",
};

/** Reads the same task list as the Academic Tasks page, so checking a task here updates it everywhere. */
export function UpcomingTasks() {
  const { t, locale, formatDate } = useI18n();
  const { tasks, upsert, update } = useTasks();
  // Rows the student just completed stay visible (struck through) until the page is left, so they can still undo.
  const [sticky, setSticky] = useState<string[]>([]);
  const before = useRef(new Map<string, AcademicTask>());

  const pool = tasks.map((x) => (sticky.includes(x.id) && x.status === "Completed" ? { ...x, status: "In progress" as const } : x));
  const rows = upcomingTasks(pool, DEMO_NOW);

  const toggle = (id: string) => {
    const real = tasks.find((x) => x.id === id);
    if (!real) return;
    if (real.status === "Completed") {
      const snap = before.current.get(id);
      if (snap) upsert(snap);
      else update(id, { status: "In progress", progress: 90 });
      return;
    }
    before.current.set(id, real);
    setSticky((s) => (s.includes(id) ? s : [...s, id]));
    update(id, { status: "Completed" });
    toast.success(t("tasks.toastCompleted"));
  };

  return (
    <section className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6 animate-fade-up">
      <div className="flex flex-wrap items-start gap-4 sm:flex-nowrap sm:gap-5">
        <IconTile icon={CalendarDays} />
        <div className="flex-1">
          <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{t("upcoming.title")}</h2>
          <p className="text-[1.0625rem] text-muted-foreground">{t("upcoming.subtitle")}</p>
        </div>
        <Link to="/academic-tasks" className="mt-2 inline-flex items-center gap-2 text-[1.0625rem] font-bold text-primary hover:underline">
          {t("upcoming.viewAll")}
          <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
        </Link>
      </div>

      {rows.length === 0 ? (
        <div className="mt-4 flex flex-col items-center rounded-2xl border border-dashed border-border px-4 py-8 text-center">
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-success-soft text-success"><PartyPopper className="h-6 w-6" /></span>
          <p className="mt-3 font-bold">{locale === "ar" ? "لا توجد مهام قادمة" : "Nothing coming up"}</p>
          <p className="text-sm text-muted-foreground">{locale === "ar" ? "أنجزت كل شيء. أضف مهمة جديدة أو خذ استراحة." : "You're all caught up. Add a task or take a break."}</p>
        </div>
      ) : (
        <ul className="mt-3 divide-y divide-border">
          {rows.map((task) => {
            const checked = tasks.find((x) => x.id === task.id)?.status === "Completed";
            const text = taskText(task, locale);
            return (
              <li key={task.id} className="flex items-center gap-3 py-3 sm:gap-5">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={checked}
                  aria-label={t("upcoming.markDone", { title: text.title })}
                  onClick={() => toggle(task.id)}
                  className={cn(
                    "flex h-6 w-6 shrink-0 items-center justify-center rounded-[0.375rem] border-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
                    checked ? "border-primary bg-primary text-primary-foreground" : "border-input bg-card hover:border-primary-glow",
                  )}
                >
                  {checked && <Check className="h-4 w-4" strokeWidth={3} />}
                </button>
                <Link to="/academic-tasks" search={{ task: task.id }} className="min-w-0 flex-1 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                  <p className={cn("text-[1.0625rem] font-bold", checked && "text-muted-foreground line-through")}>{text.title}</p>
                  <p className="text-[0.9375rem] text-muted-foreground">
                    {task.dueAt ? formatDate(task.dueAt) : t("tasks.noDue")} <span className="mx-1.5">•</span> {t("upcoming.course", { course: task.course ? courseName(task.course, locale) : t("tasks.noCourse") })}
                  </p>
                </Link>
                <span className={cn("shrink-0 rounded-lg px-3 py-1.5 text-[0.9375rem] font-medium sm:px-4 sm:text-[1rem]", priorityStyles[task.priority])}>
                  {t(`priority.${task.priority}`)}
                </span>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
