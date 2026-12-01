import { Globe, Search } from "lucide-react";
import { Link } from "@/lib/router";
import { NotificationBell } from "@/components/notifications/NotificationBell";
import { AVATAR_SRC as avatar } from "@/lib/images";
import { student } from "@/lib/dashboard-data";
import { useI18n, type Locale } from "@/lib/i18n";
import { useModKey } from "@/hooks/use-mod-key";
import { cn } from "@/lib/utils";

/** The language the toggle switches to: its short code and full name. */
const other: Record<Locale, { id: Locale; code: string; name: string }> = {
  en: { id: "ar", code: "AR", name: "العربية" },
  ar: { id: "en", code: "EN", name: "English" },
};

const roundBtn =
  "relative flex h-10 shrink-0 items-center justify-center rounded-full border border-navy-border transition-colors hover:bg-navy";

/** Header controls (search, profile, alerts, language) shown at the top of the phone/tablet drawer. */
export function MobileMenuPanel({ onOpenSearch }: { onOpenSearch: () => void }) {
  const { t, l, locale, setLocale } = useI18n();
  const modKey = useModKey();
  const next = other[locale];

  return (
    <div className="space-y-3 border-b border-sidebar-border px-4 pb-5 pt-12">
      <div className="flex items-center gap-3 rounded-2xl bg-sidebar-accent p-3">
        <img
          src={avatar}
          alt=""
          width={44}
          height={44}
          className="h-11 w-11 shrink-0 rounded-full ring-2 ring-primary-glow"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{l(student.name)}</p>
          <Link to="/profile" className="truncate text-xs text-navy-muted underline-offset-2 hover:underline">{t("header.profile")}</Link>
        </div>
        <NotificationBell className={cn(roundBtn, "w-10")} ring="ring-sidebar" iconClass="h-5 w-5" />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenSearch}
          className="flex h-11 min-w-0 flex-1 items-center gap-3 rounded-full border border-navy-border bg-navy px-4 text-start text-navy-muted transition-colors hover:border-primary-glow"
        >
          <Search className="h-4 w-4 shrink-0" />
          <span className="flex-1 truncate text-sm">{t("header.searchShort")}</span>
          <kbd dir="ltr" className="rounded-md border border-navy-border px-1.5 text-xs">
            {modKey} K
          </kbd>
        </button>
        <button
          type="button"
          onClick={() => setLocale(next.id)}
          aria-label={t("header.switchLanguage", { lang: next.name })}
          title={next.name}
          className={cn(roundBtn, "h-11 gap-1.5 px-3.5")}
        >
          <Globe className="h-[1.125rem] w-[1.125rem]" />
          <span lang={next.id} dir="ltr" className="text-sm font-bold tracking-wide">
            {next.code}
          </span>
        </button>
      </div>
    </div>
  );
}
