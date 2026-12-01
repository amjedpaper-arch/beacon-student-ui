import { ChartNoAxesColumn, CircleCheck, LayoutGrid, Leaf, Play, Search, Sparkles, Trophy, X, type LucideIcon } from "lucide-react";
import type { PathTab } from "@/lib/paths";
import { useI18n } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const tabs: { id: PathTab; icon: LucideIcon }[] = [
  { id: "all", icon: LayoutGrid },
  { id: "inProgress", icon: Play },
  { id: "recommended", icon: Sparkles },
  { id: "completed", icon: CircleCheck },
  { id: "Beginner", icon: Leaf },
  { id: "Intermediate", icon: ChartNoAxesColumn },
  { id: "Advanced", icon: Trophy },
];

export function PathsToolbar({
  tab,
  onTab,
  search,
  onSearch,
}: {
  tab: PathTab;
  onTab: (t: PathTab) => void;
  search: string;
  onSearch: (s: string) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="flex flex-col gap-3 2xl:flex-row 2xl:items-center">
      <div role="group" aria-label={t("paths.tabsLabel")} className="flex flex-wrap gap-2 sm:gap-2.5">
        {tabs.map(({ id, icon: Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onTab(id)}
              aria-pressed={active}
              className={cn(
                "inline-flex h-11 shrink-0 items-center gap-2 rounded-full border px-5 text-[0.9375rem] font-semibold transition-colors",
                active
                  ? "border-transparent bg-deep-btn text-primary-foreground shadow-pill"
                  : "border-border bg-card text-foreground shadow-card hover:border-primary-glow",
              )}
            >
              <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={2} />
              {t(`paths.tab.${id}`)}
            </button>
          );
        })}
      </div>
      <label className="flex h-11 min-w-0 items-center gap-3 rounded-full border border-border bg-card px-4 shadow-card transition-colors focus-within:border-primary-glow focus-within:ring-2 focus-within:ring-ring/30 2xl:ms-auto 2xl:w-[19rem]">
        <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder={t("paths.searchPh")}
          aria-label={t("paths.searchPh")}
          className="w-full min-w-0 bg-transparent text-[1rem] placeholder:text-muted-foreground focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {search && (
          <button type="button" onClick={() => onSearch("")} aria-label={t("paths.clearSearch")} className="rounded-full p-1 text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        )}
      </label>
    </div>
  );
}
