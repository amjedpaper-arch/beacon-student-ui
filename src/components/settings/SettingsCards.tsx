import { useRef, type ReactNode } from "react";
import {
  BadgeCheck,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  CalendarRange,
  Camera,
  Check,
  ChevronRight,
  CircleUserRound,
  Code,
  GraduationCap,
  HardDrive,
  IdCard,
  Info,
  Languages,
  Layers,
  Linkedin,
  LockKeyhole,
  Mail,
  MapPin,
  Megaphone,
  Monitor,
  Moon,
  Pencil,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  UserRound,
  Globe,
  type LucideIcon,
} from "lucide-react";
import { toast } from "sonner";
import { LOGO_SRC as logo } from "@/lib/images";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { appVersion, student } from "@/lib/dashboard-data";
import { useI18n } from "@/lib/i18n";
import type { MessageKey } from "@/lib/i18n-dict";
import { useProfile } from "@/lib/settings-store";
import {
  NOTIFICATION_KEYS,
  REGIONS,
  SERVICES,
  THEMES,
  WEEK_STARTS,
  isPhotoTooBig,
  regionLabel,
  type NotificationKey,
  type RegionId,
  type Service,
  type Settings,
  type ThemePref,
  type WeekStart,
} from "@/lib/settings";
import { cn } from "@/lib/utils";

export type CardProps = { draft: Settings; set: (patch: Partial<Settings>) => void };

export function SettingsCard({
  icon: Icon,
  title,
  subtitle,
  action,
  children,
  className,
}: {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={cn("@container rounded-3xl border border-border bg-card p-4 shadow-card sm:p-5", className)}>
      <header className="flex items-start gap-3.5">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-background text-foreground shadow-card">
          <Icon className="h-[1.375rem] w-[1.375rem]" strokeWidth={1.75} />
        </span>
        <div className="min-w-0 flex-1">
          <h2 className="text-lg font-bold leading-tight tracking-tight">{title}</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">{subtitle}</p>
        </div>
        {action}
      </header>
      <div className="mt-4">{children}</div>
    </section>
  );
}

const rowBtn =
  "flex min-h-12 w-full items-center gap-3 rounded-xl px-2 text-start transition-colors hover:bg-muted focus:outline-none focus-visible:bg-muted";
const selectTrigger = "h-11 w-auto min-w-[10.5rem] grow basis-44 rounded-xl bg-background px-3.5 text-[0.9375rem] shadow-card";

function Row({ icon: Icon, label, hint, children }: { icon: LucideIcon; label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-2 py-2.5">
      <div className="flex min-w-[9rem] flex-1 basis-36 items-center gap-3">
        <Icon className="h-5 w-5 shrink-0 text-foreground/80" strokeWidth={1.75} />
        <div className="min-w-0">
          <p className="text-[0.9375rem] font-medium">{label}</p>
          {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
        </div>
      </div>
      {children}
    </div>
  );
}

/* ---------- Account ---------- */

export function AccountCard({ draft, set, onEdit }: CardProps & { onEdit: () => void }) {
  const { t } = useI18n();
  const profile = useProfile(draft);
  const fileRef = useRef<HTMLInputElement>(null);

  const onFile = (file: File | undefined) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) return;
    if (isPhotoTooBig(file.size)) {
      toast.error(t("settings.photoTooBig"));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      set({ photo: String(reader.result) });
      toast.success(t("settings.photoUpdated"));
    };
    reader.readAsDataURL(file);
  };

  const editBtn = (
    <button
      type="button"
      onClick={onEdit}
      className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-btn-soft px-5 font-semibold text-btn-soft-foreground transition-colors hover:bg-primary-soft"
    >
      <Pencil className="h-[1.125rem] w-[1.125rem]" />
      {t("settings.editProfile")}
    </button>
  );

  return (
    <SettingsCard icon={UserRound} title={t("settings.accountTitle")} subtitle={t("settings.accountSubtitle")}>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative w-fit shrink-0">
          <img
            src={profile.photo}
            alt={profile.fullName}
            width={96}
            height={96}
            className="h-24 w-24 rounded-full object-cover ring-4 ring-primary-soft"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            aria-label={t("settings.changePhoto")}
            title={t("settings.changePhoto")}
            className="absolute bottom-0 end-0 flex h-8 w-8 items-center justify-center rounded-full bg-primary-btn text-primary-foreground shadow-pill ring-4 ring-card transition-transform hover:scale-105"
          >
            <Camera className="h-4 w-4" />
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            tabIndex={-1}
            onChange={(e) => {
              onFile(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
        </div>
        <div className="min-w-0 flex-1 space-y-1">
          <p className="truncate text-xl font-bold">{profile.fullName}</p>
          <p className="text-sm text-muted-foreground">{t("settings.role")}</p>
          <p className="flex items-center gap-2 text-sm">
            <CircleUserRound className="h-4 w-4 shrink-0 text-muted-foreground" />
            <span className="truncate" dir="ltr">{profile.email}</span>
          </p>
          <p className="inline-flex items-center gap-1.5 rounded-lg bg-muted px-2.5 py-1 text-xs font-semibold">
            <IdCard className="h-3.5 w-3.5 text-muted-foreground" />
            <span>{t("settings.id", { id: student.studentId })}</span>
          </p>
        </div>
        <div className="sm:self-center">{editBtn}</div>
      </div>
    </SettingsCard>
  );
}

/* ---------- Email & password ---------- */

export function SecurityCard({ draft, onEdit }: CardProps & { onEdit: () => void }) {
  const { t } = useI18n();
  return (
    <SettingsCard icon={LockKeyhole} title={t("settings.securityTitle")} subtitle={t("settings.securitySubtitle")}>
      <div className="divide-y divide-border">
        <button type="button" onClick={onEdit} aria-label={t("settings.changeEmail")} className={rowBtn}>
          <Mail className="h-5 w-5 shrink-0 text-foreground/80" strokeWidth={1.75} />
          <span className="min-w-0 flex-1 truncate text-[0.9375rem]" dir="ltr">
            {draft.email}
          </span>
          <span className="flex shrink-0 items-center gap-1 rounded-lg bg-success-soft px-2.5 py-1 text-xs font-semibold text-success">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
            {t("settings.verified")}
          </span>
          <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground rtl:-scale-x-100" />
        </button>
        <button type="button" onClick={() => toast(t("settings.passwordSoon"))} aria-label={t("settings.changePassword")} className={rowBtn}>
          <LockKeyhole className="h-5 w-5 shrink-0 text-foreground/80" strokeWidth={1.75} />
          <span className="flex-1 text-lg tracking-[0.2em]" aria-hidden>
            ••••••••••
          </span>
          <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground rtl:-scale-x-100" />
        </button>
      </div>
    </SettingsCard>
  );
}

/* ---------- Language & region ---------- */

export function LanguageCard({ draft, set }: CardProps) {
  const { t, locale } = useI18n();
  return (
    <SettingsCard icon={Globe} title={t("settings.nav.language")} subtitle={t("settings.languageSubtitle")}>
      <Row icon={Languages} label={t("settings.language")}>
        <Select value={draft.locale} onValueChange={(v) => set({ locale: v as Settings["locale"] })}>
          <SelectTrigger aria-label={t("settings.language")} className={selectTrigger}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="en" lang="en">English</SelectItem>
            <SelectItem value="ar" lang="ar">العربية</SelectItem>
          </SelectContent>
        </Select>
      </Row>
      <Row icon={MapPin} label={t("settings.region")}>
        <Select value={draft.region} onValueChange={(v) => set({ region: v as RegionId })}>
          <SelectTrigger aria-label={t("settings.region")} className={selectTrigger}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {REGIONS.map((r) => (
              <SelectItem key={r.id} value={r.id}>
                {regionLabel(r.id, locale)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Row>
    </SettingsCard>
  );
}

/* ---------- Appearance ---------- */

const themeIcons: Record<ThemePref, LucideIcon> = { light: Sun, dark: Moon, system: Monitor };

export function AppearanceCard({ draft, set }: CardProps) {
  const { t } = useI18n();
  return (
    <SettingsCard icon={Moon} title={t("settings.nav.appearance")} subtitle={t("settings.appearanceSubtitle")}>
      <div role="radiogroup" aria-label={t("settings.nav.appearance")} className="grid grid-cols-3 gap-2.5 pt-1 sm:gap-3">
        {THEMES.map((id) => {
          const Icon = themeIcons[id];
          const active = draft.theme === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => set({ theme: id })}
              className={cn(
                "relative flex h-24 flex-col items-center justify-center gap-2 rounded-2xl border bg-card text-[0.9375rem] font-semibold shadow-card transition-colors",
                active ? "border-2 border-primary bg-primary-soft text-primary" : "border-border hover:border-primary-glow",
              )}
            >
              <Icon className="h-7 w-7" strokeWidth={1.75} />
              {t(`settings.theme.${id}`)}
              {active && (
                <span className="absolute -end-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary-btn text-primary-foreground shadow-pill ring-2 ring-card">
                  <Check className="h-3.5 w-3.5" strokeWidth={3} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </SettingsCard>
  );
}

/* ---------- Notifications ---------- */

const notifIcons: Record<NotificationKey, LucideIcon> = {
  course: GraduationCap,
  tasks: CalendarDays,
  career: BriefcaseBusiness,
  announcements: Megaphone,
};

export function NotificationsCard({ draft, set }: CardProps) {
  const { t } = useI18n();
  return (
    <SettingsCard icon={Bell} title={t("settings.nav.notifications")} subtitle={t("settings.notificationsSubtitle")}>
      <ul className="divide-y divide-border">
        {NOTIFICATION_KEYS.map((k) => {
          const Icon = notifIcons[k];
          const id = `notif-${k}`;
          return (
            <li key={k} className="flex items-center gap-3 py-2">
              <Icon className="h-5 w-5 shrink-0 text-primary" strokeWidth={1.75} />
              <label htmlFor={id} className="flex-1 cursor-pointer text-[0.9375rem]">
                {t(`settings.notif.${k}`)}
              </label>
              <Switch
                id={id}
                checked={draft.notifications[k]}
                onCheckedChange={(v) => set({ notifications: { ...draft.notifications, [k]: v } })}
              />
            </li>
          );
        })}
      </ul>
    </SettingsCard>
  );
}

/* ---------- Privacy & security ---------- */

export function PrivacyCard({ draft, set, onEdit }: CardProps & { onEdit: () => void }) {
  const { t } = useI18n();
  return (
    <SettingsCard icon={ShieldCheck} title={t("settings.nav.privacy")} subtitle={t("settings.privacySubtitle")}>
      <div className="divide-y divide-border">
        <div className="flex items-center gap-3 px-2 py-3">
          <BadgeCheck className="h-5 w-5 shrink-0 text-foreground/80" strokeWidth={1.75} />
          <label htmlFor="two-step" className="min-w-0 flex-1 cursor-pointer">
            <span className="block text-[0.9375rem] font-medium">{t("settings.twoStep")}</span>
            <span className="block text-xs text-muted-foreground">{t("settings.twoStepHint")}</span>
          </label>
          <Switch id="two-step" checked={draft.twoStep} onCheckedChange={(v) => set({ twoStep: v })} />
        </div>
        <button type="button" onClick={onEdit} className={rowBtn}>
          <Mail className="h-5 w-5 shrink-0 text-foreground/80" strokeWidth={1.75} />
          <span className="flex-1 text-[0.9375rem] font-medium">{t("settings.changeEmail")}</span>
          <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground rtl:-scale-x-100" />
        </button>
        <button type="button" onClick={() => toast(t("settings.passwordSoon"))} className={rowBtn}>
          <LockKeyhole className="h-5 w-5 shrink-0 text-foreground/80" strokeWidth={1.75} />
          <span className="flex-1 text-[0.9375rem] font-medium">{t("settings.changePassword")}</span>
          <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground rtl:-scale-x-100" />
        </button>
      </div>
    </SettingsCard>
  );
}

/* ---------- Connected accounts ---------- */

const serviceIcons: Record<Service, LucideIcon> = { drive: HardDrive, github: Code, linkedin: Linkedin };

export function ConnectedCard({ draft, set }: CardProps) {
  const { t } = useI18n();
  return (
    <SettingsCard icon={Layers} title={t("settings.nav.connected")} subtitle={t("settings.connectedSubtitle")}>
      <ul className="divide-y divide-border">
        {SERVICES.map((s) => {
          const Icon = serviceIcons[s];
          const on = draft.connected[s];
          return (
            <li key={s} className="flex flex-wrap items-center gap-3 py-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-5 w-5" strokeWidth={1.75} />
              </span>
              <div className="min-w-0 flex-1 basis-40">
                <p className="flex items-center gap-2 font-semibold">
                  {t(`settings.service.${s}`)}
                  {on && (
                    <span className="flex items-center gap-1 rounded-md bg-success-soft px-1.5 py-0.5 text-[0.6875rem] font-semibold text-success">
                      <Check className="h-3 w-3" strokeWidth={3} />
                      {t("settings.connected")}
                    </span>
                  )}
                </p>
                <p className="text-xs text-muted-foreground">{t(`settings.serviceHint.${s}`)}</p>
              </div>
              <button
                type="button"
                onClick={() => set({ connected: { ...draft.connected, [s]: !on } })}
                className={cn(
                  "h-10 shrink-0 rounded-full px-5 text-sm font-semibold transition-colors",
                  on
                    ? "border border-border bg-card hover:border-destructive hover:text-destructive"
                    : "border border-btn-soft-border bg-btn-soft text-btn-soft-foreground hover:bg-primary-soft",
                )}
              >
                {on ? t("settings.disconnect") : t("settings.connect")}
              </button>
            </li>
          );
        })}
      </ul>
    </SettingsCard>
  );
}

/* ---------- Preferences ---------- */

export function PreferencesCard({ draft, set }: CardProps) {
  const { t } = useI18n();
  return (
    <SettingsCard icon={SlidersHorizontal} title={t("settings.nav.preferences")} subtitle={t("settings.preferencesSubtitle")}>
      <Row icon={CalendarRange} label={t("settings.weekStart")}>
        <Select value={draft.weekStart} onValueChange={(v) => set({ weekStart: v as WeekStart })}>
          <SelectTrigger aria-label={t("settings.weekStart")} className={selectTrigger}>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {WEEK_STARTS.map((d) => (
              <SelectItem key={d} value={d}>
                {t(`settings.weekday.${d}` as MessageKey)}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Row>
      <div className="flex items-center gap-3 border-t border-border py-3">
        <Sparkles className="h-5 w-5 shrink-0 text-foreground/80" strokeWidth={1.75} />
        <label htmlFor="reduce-motion" className="min-w-0 flex-1 cursor-pointer">
          <span className="block text-[0.9375rem] font-medium">{t("settings.reduceMotion")}</span>
          <span className="block text-xs text-muted-foreground">{t("settings.reduceMotionHint")}</span>
        </label>
        <Switch id="reduce-motion" checked={draft.reduceMotion} onCheckedChange={(v) => set({ reduceMotion: v })} />
      </div>
    </SettingsCard>
  );
}

/* ---------- About ---------- */

export function AboutCard() {
  const { t } = useI18n();
  return (
    <SettingsCard icon={Info} title={t("settings.nav.about")} subtitle={t("settings.aboutSubtitle")}>
      <div className="flex items-center gap-4 rounded-2xl bg-notes-hero p-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-navy-deep">
          <img src={logo} alt="" width={44} height={44} className="h-10 w-10" />
        </span>
        <div className="min-w-0">
          <p className="flex flex-wrap items-center gap-2 text-xl font-extrabold">
            {t("brand")}
            <span className="rounded-md bg-card px-2 py-0.5 text-xs font-semibold text-muted-foreground" dir="ltr">
              {t("settings.version", { v: appVersion })}
            </span>
          </p>
          <p className="mt-1 text-sm text-muted-foreground">{t("settings.aboutText")}</p>
        </div>
      </div>
    </SettingsCard>
  );
}
