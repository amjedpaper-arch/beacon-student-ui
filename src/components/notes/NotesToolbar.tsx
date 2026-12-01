import { Check, ChevronDown, Filter, Search, X } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";
import type { NoteDateRange, NoteSort } from "@/lib/notes";

const SORTS: NoteSort[] = ["updated", "created", "title"];
const RANGES: NoteDateRange[] = ["any", "7d", "30d"];

const pillBtn =
  "inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-border bg-card px-4 text-[0.9375rem] font-semibold shadow-card transition-colors hover:border-primary-glow focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/40";

export function NotesToolbar({
  search,
  onSearch,
  sort,
  onSort,
  range,
  onRange,
  pinnedOnly,
  onPinnedOnly,
  archived,
  onArchived,
}: {
  search: string;
  onSearch: (v: string) => void;
  sort: NoteSort;
  onSort: (v: NoteSort) => void;
  range: NoteDateRange;
  onRange: (v: NoteDateRange) => void;
  pinnedOnly: boolean;
  onPinnedOnly: (v: boolean) => void;
  archived: boolean;
  onArchived: (v: boolean) => void;
}) {
  const { t } = useI18n();
  const activeFilters = (range !== "any" ? 1 : 0) + (pinnedOnly ? 1 : 0) + (archived ? 1 : 0);

  return (
    <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card/70 p-2.5 shadow-card sm:flex-row sm:items-center">
      <label className="flex h-11 min-w-0 flex-1 items-center gap-3 rounded-xl border border-border bg-card px-4 shadow-card transition-colors focus-within:border-primary-glow focus-within:ring-2 focus-within:ring-ring/30 lg:max-w-[54rem]">
        <Search className="h-5 w-5 shrink-0 text-muted-foreground" />
        <input
          type="search"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          placeholder={t("notes.searchPh")}
          aria-label={t("notes.searchPh")}
          className="w-full min-w-0 bg-transparent text-[1rem] placeholder:text-muted-foreground focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {search && (
          <button type="button" onClick={() => onSearch("")} aria-label={t("notes.clearFilters")} className="rounded-full p-1 text-muted-foreground hover:text-foreground">
            <X className="h-4 w-4" />
          </button>
        )}
      </label>

      <div className="flex gap-2 sm:ms-auto">
        <DropdownMenu>
          <DropdownMenuTrigger className={cn(pillBtn, "flex-1 justify-between sm:flex-none")}>
            <span className="truncate">{t("notes.sortLabel", { by: t(`notes.sort.${sort}`) })}</span>
            <ChevronDown className="h-4 w-4 shrink-0" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-52">
            {SORTS.map((s) => (
              <DropdownMenuItem key={s} onSelect={() => onSort(s)} className="justify-between">
                {t(`notes.sort.${s}`)}
                {sort === s && <Check className="h-4 w-4 text-primary" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Popover>
          <PopoverTrigger className={cn(pillBtn, activeFilters > 0 && "border-primary-glow text-primary")}>
            <Filter className="h-4 w-4" />
            {t("notes.filter")}
            {activeFilters > 0 && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs text-primary-foreground">{activeFilters}</span>
            )}
          </PopoverTrigger>
          <PopoverContent align="end" className="w-72 rounded-2xl p-4">
            <p className="font-bold">{t("notes.filterTitle")}</p>
            <p className="mt-3 text-sm font-semibold text-muted-foreground">{t("notes.range")}</p>
            <div className="mt-2 grid grid-cols-3 gap-1.5">
              {RANGES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => onRange(r)}
                  aria-pressed={range === r}
                  className={cn(
                    "rounded-lg border px-2 py-2 text-xs font-semibold transition-colors",
                    range === r ? "border-transparent bg-primary text-primary-foreground" : "border-border hover:border-primary-glow",
                  )}
                >
                  {t(`notes.range.${r}`)}
                </button>
              ))}
            </div>
            <label className="mt-4 flex items-center justify-between gap-3 text-sm font-semibold">
              {t("notes.pinnedOnly")}
              <Switch checked={pinnedOnly} onCheckedChange={onPinnedOnly} />
            </label>
            <label className="mt-3 flex items-center justify-between gap-3 text-sm font-semibold">
              {t("notes.archivedOnly")}
              <Switch checked={archived} onCheckedChange={onArchived} />
            </label>
            {activeFilters > 0 && (
              <button
                type="button"
                onClick={() => {
                  onRange("any");
                  onPinnedOnly(false);
                  onArchived(false);
                }}
                className="mt-4 text-sm font-semibold text-primary hover:underline"
              >
                {t("notes.clearFilters")}
              </button>
            )}
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
}
