import { ArrowRight, CalendarDays, Clock, Copy, Flag, GraduationCap, MoreVertical, Pencil, Play, RotateCcw, Trash2, CircleCheck } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import { courseName, taskText, type AcademicTask } from "@/lib/tasks";
import { useI18n } from "@/lib/i18n";
import { priorityChip, statusMeta, typeIcons } from "./task-styles";

type Props = {
  task: AcademicTask;
  now: Date;
  onStart: () => void;
  onEdit: () => void;
  onComplete: () => void;
  onReopen: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
};

const chip = "inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-[0.875rem] font-semibold whitespace-nowrap";
const iconBtn =
  "flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-card transition-colors hover:border-primary-glow hover:text-primary";

export function TaskCard({ task, onStart, onEdit, onComplete, onReopen, onDuplicate, onDelete }: Props) {
  const { t, locale, formatDate } = useI18n();
  const text = taskText(task, locale);
  const TypeIcon = typeIcons[task.type];
  const StatusIcon = statusMeta[task.status].icon;
  const inProgress = task.status === "In progress";
  const completed = task.status === "Completed";

  return (
    <article
      className={cn(
        "flex flex-col rounded-3xl border bg-card p-5 sm:p-6 shadow-card transition-shadow animate-fade-up hover:shadow-pill",
        inProgress ? "border-primary-glow ring-1 ring-primary-glow/40" : "border-border",
      )}
    >
      <div className="flex items-center gap-2">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
          <TypeIcon className="h-[1.125rem] w-[1.125rem]" strokeWidth={2.25} />
        </span>
        <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
          <span className={cn(chip, "bg-primary-soft text-primary")}>{t(`type.${task.type}`)}</span>
          <span className={cn(chip, statusMeta[task.status].chip)}>
            <StatusIcon className="h-3.5 w-3.5" />
            {t(`status.${task.status}`)}
          </span>
          <span className={cn(chip, priorityChip[task.priority])}>
            <Flag className="h-3.5 w-3.5" />
            {t(`priority.${task.priority}`)}
          </span>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={t("tasks.more", { title: text.title })}
            className="rounded-lg p-1.5 text-foreground hover:bg-muted focus:outline-none"
          >
            <MoreVertical className="h-5 w-5" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            {completed ? (
              <DropdownMenuItem onSelect={onReopen}>
                <RotateCcw className="h-4 w-4" /> {t("tasks.reopen")}
              </DropdownMenuItem>
            ) : (
              <DropdownMenuItem onSelect={onComplete}>
                <CircleCheck className="h-4 w-4" /> {t("tasks.markComplete")}
              </DropdownMenuItem>
            )}
            <DropdownMenuItem onSelect={onDuplicate}>
              <Copy className="h-4 w-4" /> {t("tasks.duplicate")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={onDelete} className="text-destructive focus:text-destructive">
              <Trash2 className="h-4 w-4" /> {t("tasks.delete")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <h2 className={cn("mt-4 text-xl font-bold tracking-tight sm:text-2xl", completed && "text-muted-foreground line-through")}>
        {text.title}
      </h2>
      {text.description && (
        <p className="mt-1.5 line-clamp-3 text-[1.0625rem] leading-snug text-muted-foreground">{text.description}</p>
      )}

      <div className="mt-4 rounded-2xl bg-muted p-4">
        <div className="grid grid-cols-[1fr_auto] gap-4">
          <div className="flex gap-3">
            <CalendarDays className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
            <div>
              <p className="text-[0.875rem] text-muted-foreground">{t("tasks.dueDate")}</p>
              <p className="text-[0.9375rem] font-bold">{task.dueAt ? formatDate(task.dueAt, true) : t("tasks.noDue")}</p>
            </div>
          </div>
          <div className="flex gap-3 border-s border-border ps-4">
            <Clock className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
            <div>
              <p className="text-[0.875rem] text-muted-foreground">{t("tasks.estimated")}</p>
              <p className="text-[0.9375rem] font-bold">{t("tasks.minutes", { n: task.estimatedMinutes })}</p>
            </div>
          </div>
        </div>
        <div className="mt-3 flex gap-3">
          <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
          <div>
            <p className="text-[0.875rem] text-muted-foreground">{t("tasks.course")}</p>
            <p className="text-[1rem] font-bold">{task.course ? courseName(task.course, locale) : t("tasks.noCourse")}</p>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between text-[1.0625rem]">
        <span>{t("tasks.progress")}</span>
        <span className="font-bold">{task.progress}%</span>
      </div>
      <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-primary-soft">
        <div className="h-full rounded-full bg-progress transition-all" style={{ width: `${task.progress}%` }} />
      </div>

      <div className="mt-auto flex items-center gap-3 pt-6">
        {completed ? (
          <span className="inline-flex h-12 items-center gap-2 rounded-full bg-success-soft px-6 text-[1.0625rem] font-semibold text-success">
            <CircleCheck className="h-5 w-5" /> {t("tasks.completed")}
          </span>
        ) : inProgress ? (
          <button
            type="button"
            onClick={onEdit}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-continue-btn px-5 sm:gap-2.5 sm:px-6 text-[1.125rem] font-semibold text-primary-foreground shadow-pill transition-transform hover:-translate-y-0.5"
          >
            <Play className="h-5 w-5" /> {t("tasks.continue")} <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onStart}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-btn-soft-border bg-btn-soft px-5 sm:gap-2.5 sm:px-6 text-[1.125rem] font-semibold text-btn-soft-foreground transition-colors hover:border-btn-soft-foreground"
          >
            <Play className="h-5 w-5" /> {t("tasks.start")} <ArrowRight className="h-5 w-5 rtl:-scale-x-100" />
          </button>
        )}
        <div className="ms-auto flex gap-2 sm:gap-3">
          <button type="button" onClick={onEdit} aria-label={t("tasks.edit", { title: text.title })} className={iconBtn}>
            <Pencil className="h-5 w-5" />
          </button>
        </div>
      </div>
    </article>
  );
}
