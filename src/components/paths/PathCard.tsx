import { ArrowRight, ChartNoAxesColumn, CircleCheck, Clock3, Eye, Layers, MoreVertical, RotateCcw, Sparkles } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { pathStatus, type LearningPath } from "@/lib/paths";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { levelChip, pathIcons, toneTile } from "./path-styles";

type Props = {
  path: LearningPath;
  percent: number;
  onAdvance: () => void;
  onDetails: () => void;
  onComplete: () => void;
  onReset: () => void;
};

export function PathCard({ path, percent, onAdvance, onDetails, onComplete, onReset }: Props) {
  const { t, l } = useI18n();
  const Icon = pathIcons[path.art];
  const status = pathStatus(percent);
  const title = l(path.title);
  const action = status === "completed" ? t("paths.view") : status === "inProgress" ? t("paths.continue") : t("paths.start");

  return (
    <article className="flex flex-col rounded-3xl border border-border bg-card p-5 shadow-card transition-shadow animate-fade-up hover:shadow-pill">
      <div className="flex gap-4">
        <button
          type="button"
          onClick={onDetails}
          aria-label={t("paths.details")}
          className={cn("flex h-[4.75rem] w-[4.75rem] shrink-0 items-center justify-center rounded-2xl transition-transform hover:-translate-y-0.5", toneTile[path.tone])}
        >
          <Icon className="h-10 w-10" strokeWidth={1.6} />
        </button>
        <div className="min-w-0 flex-1">
          <div className="flex items-start gap-2">
            <h2 className="min-w-0 flex-1 text-lg font-bold leading-snug tracking-tight sm:text-xl">
              <button type="button" onClick={onDetails} className="text-start hover:text-primary">
                {title}
              </button>
            </h2>
            <DropdownMenu>
              <DropdownMenuTrigger
                aria-label={t("paths.more", { title })}
                className="-me-1.5 -mt-0.5 rounded-lg p-1.5 text-foreground hover:bg-muted focus:outline-none"
              >
                <MoreVertical className="h-5 w-5" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-52">
                <DropdownMenuItem onSelect={onDetails}>
                  <Eye className="h-4 w-4" /> {t("paths.details")}
                </DropdownMenuItem>
                {status !== "completed" && (
                  <DropdownMenuItem onSelect={onComplete}>
                    <CircleCheck className="h-4 w-4" /> {t("paths.markComplete")}
                  </DropdownMenuItem>
                )}
                {status !== "notStarted" && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onSelect={onReset} className="text-destructive focus:text-destructive">
                      <RotateCcw className="h-4 w-4" /> {t("paths.reset")}
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
          <p className="mt-1 text-[0.9375rem] leading-snug text-muted-foreground">{l(path.description)}</p>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem]">
        <span className={cn("inline-flex h-8 items-center gap-1.5 rounded-lg px-3 font-semibold", levelChip[path.level])}>
          <ChartNoAxesColumn className="h-4 w-4" strokeWidth={2.25} /> {t(`level.${path.level}`)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Clock3 className="h-[1.125rem] w-[1.125rem] text-muted-foreground" /> {t("common.weeks", { n: path.weeks })}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Layers className="h-[1.125rem] w-[1.125rem] text-muted-foreground" /> {t("common.modules", { n: path.modules })}
        </span>
        {path.recommended && status !== "completed" && (
          <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">
            <Sparkles className="h-4 w-4" /> {t("paths.recommended")}
          </span>
        )}
      </div>

      <div className="mt-auto flex items-end gap-4 pt-5">
        <div className="min-w-0 flex-1">
          <p className="text-[0.9375rem] font-semibold">
            {t("paths.statusLine", { status: t(`paths.status.${status}`), n: percent })}
          </p>
          <div className="mt-2 flex items-center gap-2">
            <div
              role="progressbar"
              aria-valuenow={percent}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={title}
              className="h-2.5 flex-1 overflow-hidden rounded-full bg-primary-soft"
            >
              <div className="h-full rounded-full bg-progress transition-all" style={{ width: `${percent}%` }} />
            </div>
            {status === "completed" && <CircleCheck className="h-5 w-5 shrink-0 fill-progress text-card" />}
          </div>
        </div>
        <button
          type="button"
          onClick={status === "completed" ? onDetails : onAdvance}
          className="inline-flex h-10 shrink-0 items-center gap-2 rounded-full bg-deep-btn px-5 text-[0.9375rem] font-semibold text-primary-foreground shadow-pill transition-transform hover:-translate-y-0.5"
        >
          {action}
          <ArrowRight className="h-4 w-4 rtl:-scale-x-100" strokeWidth={2.5} />
        </button>
      </div>
    </article>
  );
}
