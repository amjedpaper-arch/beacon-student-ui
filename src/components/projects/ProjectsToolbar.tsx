import { BookOpen, Check, ChevronDown, FolderOpen, LayoutGrid, List, Search, Star, User, Users, X, type LucideIcon } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import type { MessageKey } from "@/lib/i18n-dict";
import { useI18n } from "@/lib/i18n";
import { courseName } from "@/lib/tasks";
import {
  PROJECT_CATEGORIES,
  PROJECT_SORTS,
  PROJECT_STATUSES,
  type ProjectQuery,
  type ProjectTab,
} from "@/lib/projects";
import { cn } from "@/lib/utils";

export type ProjectView = "grid" | "list";

const tabs: { id: ProjectTab; label: MessageKey; icon: LucideIcon }[] = [
  { id: "all", label: "projects.tab.all", icon: FolderOpen },
  { id: "mine", label: "projects.tab.mine", icon: User },
  { id: "team", label: "projects.tab.team", icon: Users },
  { id: "course", label: "projects.tab.course", icon: BookOpen },
  { id: "portfolio", label: "projects.tab.portfolio", icon: Star },
];

const selectBtn =
  "inline-flex h-11 w-full min-w-0 items-center justify-between gap-2 rounded-xl border border-border bg-card px-4 text-[0.9375rem] font-semibold shadow-card transition-colors hover:border-primary-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/40 data-[state=open]:border-primary-glow";

function FilterSelect<T extends string>({
  label,
  value,
  options,
  onChange,
  active,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (v: T) => void;
  active?: boolean;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={cn(selectBtn, active && "border-primary-glow text-primary")}>
        <span className="truncate">{label}</span>
        <ChevronDown className="h-4 w-4 shrink-0" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="max-h-80 w-56 overflow-y-auto">
        {options.map((o) => (
          <DropdownMenuItem key={o.value} onSelect={() => onChange(o.value)} className="justify-between">
            <span className="truncate">{o.label}</span>
            {value === o.value && <Check className="h-4 w-4 shrink-0 text-primary" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

export function ProjectsToolbar({
  query,
  onChange,
  courses,
  skills,
  view,
  onView,
}: {
  query: ProjectQuery;
  onChange: (patch: Partial<ProjectQuery>) => void;
  courses: string[];
  skills: string[];
  view: ProjectView;
  onView: (v: ProjectView) => void;
}) {
  const { t, locale } = useI18n();
  const any = t("projects.any");
  const statusLabel = query.status === "all" ? any : t(`projects.status.${query.status}`);
  const typeLabel = query.category === "all" ? any : t(`projects.cat.${query.category}`);
  const courseLabel = query.course === "all" ? any : courseName(query.course, locale);
  const skillLabel = query.skill === "all" ? any : query.skill;

  return (
    <div className="space-y-3">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div role="group" aria-label={t("projects.tabsLabel")} className="flex flex-wrap gap-2 sm:gap-2.5">
          {tabs.map(({ id, label, icon: Icon }) => {
            const active = query.tab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onChange({ tab: id })}
                aria-pressed={active}
                className={cn(
                  "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-[0.9375rem] font-semibold transition-colors",
                  active
                    ? "border-transparent bg-deep-btn text-primary-foreground shadow-pill"
                    : "border-border bg-card text-foreground shadow-card hover:border-primary-glow",
                )}
              >
                <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={2} />
                {t(label)}
              </button>
            );
          })}
        </div>
        <label className="flex h-11 min-w-0 items-center gap-3 rounded-full border border-border bg-card px-4 shadow-card transition-colors focus-within:border-primary-glow focus-within:ring-2 focus-within:ring-ring/30 xl:ms-auto xl:w-[20rem]">
          <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
          <input
            type="search"
            value={query.search}
            onChange={(e) => onChange({ search: e.target.value })}
            placeholder={t("projects.searchPh")}
            aria-label={t("projects.searchPh")}
            className="w-full min-w-0 bg-transparent text-[1rem] placeholder:text-muted-foreground focus:outline-none [&::-webkit-search-cancel-button]:hidden"
          />
          {query.search && (
            <button
              type="button"
              onClick={() => onChange({ search: "" })}
              aria-label={t("projects.clearSearch")}
              className="rounded-full p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      <div className="flex items-start gap-3">
        <div className="grid flex-1 grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 xl:max-w-[60rem]">
          <FilterSelect
            label={t("projects.filter.status", { v: statusLabel })}
            value={query.status}
            active={query.status !== "all"}
            onChange={(status) => onChange({ status })}
            options={[{ value: "all", label: any }, ...PROJECT_STATUSES.map((s) => ({ value: s, label: t(`projects.status.${s}`) }))]}
          />
          <FilterSelect
            label={t("projects.filter.type", { v: typeLabel })}
            value={query.category}
            active={query.category !== "all"}
            onChange={(category) => onChange({ category })}
            options={[{ value: "all", label: any }, ...PROJECT_CATEGORIES.map((c) => ({ value: c, label: t(`projects.cat.${c}`) }))]}
          />
          <FilterSelect
            label={t("projects.filter.course", { v: courseLabel })}
            value={query.course}
            active={query.course !== "all"}
            onChange={(course) => onChange({ course })}
            options={[{ value: "all", label: any }, ...courses.map((c) => ({ value: c, label: courseName(c, locale) }))]}
          />
          <FilterSelect
            label={t("projects.filter.skill", { v: skillLabel })}
            value={query.skill}
            active={query.skill !== "all"}
            onChange={(skill) => onChange({ skill })}
            options={[{ value: "all", label: any }, ...skills.map((s) => ({ value: s, label: s }))]}
          />
          <FilterSelect
            label={t("projects.filter.sort", { v: t(`projects.sort.${query.sort}`) })}
            value={query.sort}
            onChange={(sort) => onChange({ sort })}
            options={PROJECT_SORTS.map((s) => ({ value: s, label: t(`projects.sort.${s}`) }))}
          />
        </div>
        <div className="ms-auto hidden shrink-0 gap-1.5 md:flex">
          {(
            [
              ["grid", LayoutGrid, "projects.viewGrid"],
              ["list", List, "projects.viewList"],
            ] as const
          ).map(([id, Icon, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => onView(id)}
              aria-pressed={view === id}
              aria-label={t(label)}
              title={t(label)}
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-xl border transition-colors",
                view === id
                  ? "border-transparent bg-deep-btn text-primary-foreground shadow-pill"
                  : "border-border bg-card text-foreground shadow-card hover:border-primary-glow",
              )}
            >
              <Icon className="h-5 w-5" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
