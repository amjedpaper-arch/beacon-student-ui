import { CalendarDays, CircleCheck, ClipboardCheck, Copy, MoreVertical, Pencil, RotateCcw, Star, StarOff, Trash2, Briefcase, User, Users } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { projectText, type Project } from "@/lib/projects";
import { useI18n } from "@/lib/i18n";
import { useTx } from "@/components/cv/cv-ui";
import { cn } from "@/lib/utils";
import { artIcons, kindIcons, techTone } from "./project-styles";

type Props = {
  project: Project;
  layout: "grid" | "list";
  onEdit: () => void;
  /** Opens milestones, evidence and review (optional so existing callers keep working). */
  onDetails?: () => void;
  onComplete: () => void;
  onReopen: () => void;
  onToggleFeatured: () => void;
  onTogglePortfolio: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
};

const chip = "inline-flex h-7 items-center gap-1.5 rounded-lg px-2.5 text-[0.8125rem] font-semibold whitespace-nowrap";

export function ProjectCard({ project, layout, onEdit, onDetails, onComplete, onReopen, onToggleFeatured, onTogglePortfolio, onDuplicate, onDelete }: Props) {
  const { t, locale, formatDate } = useI18n();
  const { tx } = useTx();
  const text = projectText(project, locale);
  const Art = artIcons[project.art];
  const KindIcon = kindIcons[project.kind];
  const completed = project.status === "Completed";
  const list = layout === "list";

  return (
    <article
      className={cn(
        "@container flex flex-col rounded-3xl border border-border bg-card p-4 shadow-card transition-shadow animate-fade-up hover:shadow-pill sm:p-5",
        project.featured && "border-primary-glow/70",
      )}
    >
      <div className={cn("flex flex-col gap-4", list && "@3xl:flex-row @3xl:items-center @3xl:gap-6")}>
        <div className="flex min-w-0 flex-1 gap-4">
          <button
            type="button"
            onClick={onEdit}
            aria-label={t("projects.edit")}
            className="relative flex h-[4.75rem] w-[4.75rem] shrink-0 items-center justify-center rounded-2xl bg-insight text-primary shadow-card transition-transform hover:-translate-y-0.5 @md:h-[5.5rem] @md:w-[5.5rem]"
          >
            <Art className="h-9 w-9 @md:h-11 @md:w-11" strokeWidth={1.6} />
            {project.featured && (
              <span className="absolute -end-1.5 -top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-pill" title={t("projects.featured")}>
                <Star className="h-3.5 w-3.5 fill-current" />
              </span>
            )}
          </button>
          <div className="min-w-0 flex-1">
            <div className="flex items-start gap-2">
              <h2 className="min-w-0 flex-1 text-lg font-bold leading-snug tracking-tight @md:text-xl">
                <button type="button" onClick={onEdit} className="text-start hover:text-primary">
                  {text.title}
                </button>
              </h2>
              <DropdownMenu>
                <DropdownMenuTrigger
                  aria-label={t("projects.more", { title: text.title })}
                  className="-me-1.5 -mt-0.5 rounded-lg p-1.5 text-foreground hover:bg-muted focus:outline-none"
                >
                  <MoreVertical className="h-5 w-5" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  {onDetails && (
                    <DropdownMenuItem onSelect={onDetails}>
                      <ClipboardCheck className="h-4 w-4" /> {tx("Milestones & evidence", "المراحل والأدلة")}
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onSelect={onEdit}>
                    <Pencil className="h-4 w-4" /> {t("projects.edit")}
                  </DropdownMenuItem>
                  {completed ? (
                    <DropdownMenuItem onSelect={onReopen}>
                      <RotateCcw className="h-4 w-4" /> {t("projects.reopen")}
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem onSelect={onComplete}>
                      <CircleCheck className="h-4 w-4" /> {t("projects.markComplete")}
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onSelect={onToggleFeatured}>
                    {project.featured ? <StarOff className="h-4 w-4" /> : <Star className="h-4 w-4" />}
                    {project.featured ? t("projects.unfeature") : t("projects.feature")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={onTogglePortfolio}>
                    <Briefcase className="h-4 w-4" />
                    {project.portfolioReady ? t("projects.portfolioRemove") : t("projects.portfolioAdd")}
                  </DropdownMenuItem>
                  <DropdownMenuItem onSelect={onDuplicate}>
                    <Copy className="h-4 w-4" /> {t("projects.duplicate")}
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onSelect={onDelete} className="text-destructive focus:text-destructive">
                    <Trash2 className="h-4 w-4" /> {t("projects.delete")}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {text.description && (
              <p className={cn("mt-1 text-[0.9375rem] leading-snug text-muted-foreground", !list && "line-clamp-2")}>
                {text.description}
              </p>
            )}
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <span className={cn(chip, "bg-primary-soft text-primary")}>{t(`projects.cat.${project.category}`)}</span>
              {project.tech.map((name) => (
                <span key={name} className={cn(chip, "border border-border bg-card text-foreground")}>
                  <span className={cn("h-2 w-2 rounded-full", techTone(name))} />
                  <span dir="ltr">{name}</span>
                </span>
              ))}
              {project.portfolioReady && (
                <span className={cn(chip, "bg-success-soft text-success")}>
                  <Briefcase className="h-3.5 w-3.5" /> {t("projects.portfolioReady")}
                </span>
              )}
            </div>
          </div>
        </div>

        <div className={cn("space-y-3", list && "@3xl:w-[22rem] @3xl:shrink-0")}>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[0.875rem] text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <KindIcon className="h-4 w-4" /> {t(`projects.kind.${project.kind}`)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              {project.members > 1 ? <Users className="h-4 w-4" /> : <User className="h-4 w-4" />}
              {project.members > 1 ? t("projects.members", { n: project.members }) : t("projects.member1")}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays className="h-4 w-4" /> {formatDate(project.date)}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="w-[6.5rem] shrink-0 text-[0.9375rem] font-semibold">{t(`projects.status.${project.status}`)}</span>
            <div
              role="progressbar"
              aria-valuenow={project.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={t("projects.formProgress")}
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-primary-soft"
            >
              <div className="h-full rounded-full bg-progress transition-all" style={{ width: `${project.progress}%` }} />
            </div>
            <span className="w-10 shrink-0 text-end text-[0.9375rem] font-bold">{project.progress}%</span>
            {completed && <CircleCheck className="-ms-1 h-5 w-5 shrink-0 fill-success text-card" />}
          </div>
        </div>
      </div>
    </article>
  );
}
