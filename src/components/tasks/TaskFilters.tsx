import { CalendarDays, CircleCheck, Clock, LayoutGrid, Play, Plus, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { TaskFilter } from "@/lib/tasks";
import type { MessageKey } from "@/lib/i18n-dict";
import { useI18n } from "@/lib/i18n";

const filters: { id: TaskFilter; label: MessageKey; icon: LucideIcon }[] = [
  { id: "all", label: "filter.all", icon: LayoutGrid },
  { id: "active", label: "filter.active", icon: Play },
  { id: "overdue", label: "filter.overdue", icon: Clock },
  { id: "dueSoon", label: "filter.dueSoon", icon: CalendarDays },
  { id: "completed", label: "filter.completed", icon: CircleCheck },
];

export function TaskFilters({
  value,
  onChange,
  onNew,
}: {
  value: TaskFilter;
  onChange: (f: TaskFilter) => void;
  onNew: () => void;
}) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-4 xl:flex-row xl:items-center">
      <div className="flex flex-wrap gap-2 sm:gap-3">
        {filters.map(({ id, label, icon: Icon }) => {
          const active = value === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChange(id)}
              aria-pressed={active}
              className={cn(
                "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-sm sm:h-12 sm:gap-3 sm:px-6 sm:text-[1.0625rem] font-semibold transition-colors",
                active
                  ? "border-transparent bg-deep-btn text-primary-foreground shadow-pill"
                  : "border-border bg-card text-foreground shadow-card hover:border-primary-glow",
              )}
            >
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2} />
              {t(label)}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        onClick={onNew}
        className="inline-flex h-12 shrink-0 self-start items-center justify-center gap-3 rounded-full bg-primary-btn px-7 text-[1.0625rem] font-semibold text-primary-foreground shadow-pill transition-transform hover:-translate-y-0.5 xl:ms-auto"
      >
        <Plus className="h-5 w-5" strokeWidth={2.5} />
        {t("tasks.new")}
      </button>
    </div>
  );
}
