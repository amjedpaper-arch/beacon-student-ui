import { openSignOutDialog } from "@/components/auth/SignOutDialog";
import { Check, ChevronDown, Globe, LogOut, Menu, Settings, UserRound, Search } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LOGO_SRC as logo } from "@/lib/images";
import { AVATAR_SRC as avatar } from "@/lib/images";
import { student } from "@/lib/dashboard-data";
import { useI18n, type Locale } from "@/lib/i18n";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { Link } from "@/lib/router";
import { useModKey } from "@/hooks/use-mod-key";
import { cn } from "@/lib/utils";
import { preloadSearchArt } from "@/components/search/SearchDialog";

const languages: { id: Locale; label: string }[] = [
  { id: "en", label: "English" },
  { id: "ar", label: "العربية" },
];

const iconBtn = "flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-colors hover:bg-sidebar-accent";

export function AppHeader({
  collapsed,
  onOpenMenu,
  onOpenSearch,
}: {
  collapsed: boolean;
  onOpenMenu: () => void;
  onOpenSearch: () => void;
}) {
  const { t, l, locale, setLocale } = useI18n();
  const modKey = useModKey();
  const current = languages.find((x) => x.id === locale) ?? { id: "en", label: "English" };

  return (
    <header className="sticky top-0 z-30 flex h-[4.75rem] items-center gap-1.5 border-b border-navy-border bg-navy-deep px-2 text-navy-foreground sm:gap-3 sm:px-4 lg:px-0">

      {/* Brand column: matches the side menu's width on desktop so the search box stays centred. */}
      <div
        className={cn(
          "flex min-w-0 items-center gap-3 transition-[width,padding] duration-300 ease-out",
          collapsed ? "lg:w-[5.5rem] lg:justify-center lg:px-0" : "lg:w-[17.1875rem] lg:ps-8 lg:pe-4",
        )}
      >
        <img src={logo} alt={t("brand")} width={44} height={44} fetchPriority="high" decoding="async" className="h-10 w-10 shrink-0" />
        {!collapsed && (
          <span className="hidden text-xl font-bold tracking-tight min-[400px]:inline sm:text-2xl">{t("brand")}</span>
        )}
      </div>

      <div className="hidden flex-1 justify-center px-4 lg:flex">
        <button
          type="button"
          onClick={onOpenSearch} onPointerEnter={preloadSearchArt} onFocus={preloadSearchArt}
          className="flex h-12 w-full max-w-[36.125rem] items-center gap-3 rounded-full border border-navy-border bg-navy px-5 text-start transition-colors hover:border-primary-glow focus:outline-none focus-visible:border-primary-glow"
        >
          <Search className="h-5 w-5 shrink-0 text-navy-muted" />
          <span className="flex-1 truncate text-[1.0625rem] text-navy-muted">
            {t("header.search")} {modKey} K...
          </span>
          <kbd className="hidden shrink-0 rounded-md border border-navy-border px-2 py-0.5 font-sans text-sm text-navy-muted lg:inline" dir="ltr">
            {modKey} | K
          </kbd>
        </button>
      </div>

      <div className="ms-auto hidden items-center gap-2 pe-5 lg:flex">
        <button type="button" onClick={onOpenSearch} onPointerEnter={preloadSearchArt} onFocus={preloadSearchArt} aria-label={t("header.searchShort")} className={cn(iconBtn, "md:hidden")}>
          <Search className="h-5 w-5" />
        </button>

        <NotificationBell className={iconBtn} ring="ring-navy-deep" />

        <DropdownMenu>
          <DropdownMenuTrigger className="flex h-11 items-center gap-2 rounded-full border border-navy-border pe-2 ps-1 text-[1.0625rem] hover:bg-sidebar-accent focus:outline-none sm:h-12 sm:gap-2.5 sm:pe-4 sm:ps-1.5">
            <img src={avatar} alt="" width={36} height={36} className="h-8 w-8 rounded-full ring-2 ring-primary-glow sm:h-9 sm:w-9" />
            <span className="hidden sm:inline">{l(student.name)}</span>
            <ChevronDown className="h-4 w-4" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-60">
            <div className="flex items-center gap-3 px-3 py-2.5">
              <img src={avatar} alt="" width={40} height={40} className="h-10 w-10 rounded-full ring-2 ring-primary-soft" />
              <div className="min-w-0">
                <p className="truncate font-semibold">{l(student.name)}</p>
                <p className="truncate text-xs text-muted-foreground">{t("brand")}</p>
              </div>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem asChild><Link to="/profile"><UserRound /> {t("header.profile")}</Link></DropdownMenuItem>
            <DropdownMenuItem asChild><Link to="/settings"><Settings /> {t("header.settings")}</Link></DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onSelect={openSignOutDialog} className="text-destructive focus:bg-critical-soft focus:text-destructive [&>svg]:text-destructive focus:[&>svg]:text-destructive">
              <LogOut className="rtl:-scale-x-100" /> {t("header.signOut")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <span className="mx-1 hidden h-8 w-px bg-navy-border sm:block" />

        <DropdownMenu>
          <DropdownMenuTrigger
            aria-label={t("header.language")}
            className="flex h-11 items-center gap-2 rounded-full border border-navy-border px-2.5 text-[1.0625rem] hover:bg-sidebar-accent focus:outline-none sm:h-12 sm:gap-2.5 sm:px-4"
          >
            <Globe className="h-5 w-5" />
            <span className="hidden sm:inline">{current.label}</span>
            <ChevronDown className="hidden h-4 w-4 sm:block" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {languages.map((lang) => (
              <DropdownMenuItem
                key={lang.id}
                onSelect={() => setLocale(lang.id)}
                lang={lang.id}
                className={cn(lang.id === locale && "bg-primary-soft text-primary [&>svg]:text-primary")}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-muted text-xs font-bold text-foreground">
                  {lang.id === "en" ? "EN" : "ع"}
                </span>
                <span className="flex-1">{lang.label}</span>
                {lang.id === locale && <Check className="h-4 w-4 text-primary" />}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <button type="button" onClick={onOpenMenu} aria-label={t("header.openMenu")} className={cn(iconBtn, "ms-auto border border-navy-border lg:hidden")}>
        <Menu className="h-6 w-6" />
      </button>
    </header>
  );
}
