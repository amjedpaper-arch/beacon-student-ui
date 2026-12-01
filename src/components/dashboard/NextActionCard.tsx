import { ArrowRight, CalendarDays, CircleCheck, Crosshair, Flag } from "lucide-react";
import { useNavigate } from "@/lib/router";
import { DEMO_NOW } from "@/lib/demo-clock";
import { pickNextAction, taskText } from "@/lib/tasks";
import { useTasks } from "@/components/tasks/useTasks";
import { IconTile } from "./IconTile";
import { useI18n } from "@/lib/i18n";

/** The next best action is derived from the task list: highest priority first, then nearest deadline. */
export function NextActionCard() {
  const { t, locale, formatDate } = useI18n();
  const { tasks } = useTasks();
  const navigate = useNavigate();
  const next = pickNextAction(tasks, DEMO_NOW);
  const text = next ? taskText(next, locale) : null;
  return (
    <section className="relative overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-card animate-fade-up sm:p-6">
      <div className="pointer-events-none absolute inset-0 bg-card-wave" />
      <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
        <div className="flex flex-1 gap-4 sm:gap-5">
          <IconTile icon={next ? Crosshair : CircleCheck} />
          <div className="min-w-0">
            <p className="text-sm font-bold uppercase tracking-[0.12em] text-primary">{t("next.eyebrow")}</p>
            {next && text ? (
              <>
                <h2 className="mt-1.5 text-xl font-bold sm:text-2xl tracking-tight">{text.title}</h2>
                <p className="mt-1 text-[1rem] text-muted-foreground">{text.description}</p>
                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-2 rounded-xl bg-muted px-3 py-2 text-[0.9375rem] sm:px-4 sm:text-[1rem] font-medium">
                    <CalendarDays className="h-4 w-4" />
                    {next.dueAt ? t("next.due", { date: formatDate(next.dueAt) }) : t("tasks.noDue")}
                  </span>
                  <span className="inline-flex items-center gap-2 rounded-xl bg-critical-soft px-3 py-2 text-[0.9375rem] sm:px-4 sm:text-[1rem] font-medium text-critical">
                    <Flag className="h-4 w-4" />
                    {t("next.priority", { priority: t(`priority.${next.priority}`) })}
                  </span>
                </div>
              </>
            ) : (
              <>
                <h2 className="mt-1.5 text-xl font-bold sm:text-2xl tracking-tight">{locale === "ar" ? "أنجزت كل مهامك" : "You're all caught up"}</h2>
                <p className="mt-1 text-[1rem] text-muted-foreground">{locale === "ar" ? "لا توجد مهام مفتوحة. خطّط لأسبوعك أو أضف مهمة جديدة." : "No open tasks. Plan your week or add a new task."}</p>
              </>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={() => void navigate(next ? { to: "/academic-tasks", search: { task: next.id } } : { to: "/planner" })}
          className="inline-flex h-12 shrink-0 items-center justify-center gap-3 self-start rounded-full bg-navy px-7 text-[1.0625rem] font-semibold text-navy-foreground shadow-pill transition-transform hover:-translate-y-0.5 md:self-center"
        >
          {next ? t("next.cta") : locale === "ar" ? "افتح المخطط" : "Open planner"}
          <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
        </button>
      </div>
    </section>
  );
}
