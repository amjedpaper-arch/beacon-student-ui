"use client";

import { useState } from "react";
import { useNavigate, useAppSearch } from "@/lib/router";
import { Check, UserRound } from "lucide-react";
import { toast } from "sonner";
import { SettingsHero } from "@/components/settings/SettingsHero";
import { SETTINGS_SECTIONS, SettingsNav, type SettingsSection } from "@/components/settings/SettingsNav";
import {
  AboutCard,
  AccountCard,
  AppearanceCard,
  ConnectedCard,
  LanguageCard,
  NotificationsCard,
  PreferencesCard,
  PrivacyCard,
  SecurityCard,
} from "@/components/settings/SettingsCards";
import { PremiumDialog, PremiumDialogBody, PremiumDialogContent, PremiumDialogHeader } from "@/components/ui/premium-dialog";
import { translate, useI18n } from "@/lib/i18n";
import { changedKeys, validateProfile, type Settings } from "@/lib/settings";
import { saveSettings, useProfile, useSavedSettings } from "@/lib/settings-store";
import { cn } from "@/lib/utils";

type SettingsSearch = { section?: SettingsSection };


const validateSearch = (s: Record<string, unknown>): SettingsSearch =>
    SETTINGS_SECTIONS.includes(s["section"] as SettingsSection) && s["section"] !== "account"
      ? { section: s["section"] as SettingsSection }
      : {};

export function SettingsPage() {
  const { t, locale, setLocale } = useI18n();
  const saved = useSavedSettings();
  const navigate = useNavigate();
  const section = useAppSearch(validateSearch).section ?? "account";
  const [patch, setPatch] = useState<Partial<Settings>>({});
  const [editOpen, setEditOpen] = useState(false);

  const baseline: Settings = { ...saved, locale };
  const draft: Settings = { ...baseline, ...patch };
  const dirty = changedKeys(baseline, draft).length > 0;
  const set = (p: Partial<Settings>) => setPatch((prev) => ({ ...prev, ...p }));
  const props = { draft, set };
  const onEdit = () => setEditOpen(true);

  const save = () => {
    saveSettings(draft);
    if (draft.locale !== locale) setLocale(draft.locale);
    setPatch({});
    toast.success(translate(draft.locale, "settings.saved"));
  };

  const content =
    section === "account" ? (
      <div className="@container space-y-5">
        <AccountCard {...props} onEdit={onEdit} />
        <div className="grid grid-cols-1 gap-5 @3xl:grid-cols-2">
          <SecurityCard {...props} onEdit={onEdit} />
          <LanguageCard {...props} />
          <AppearanceCard {...props} />
          <NotificationsCard {...props} />
        </div>
      </div>
    ) : (
      <div className="max-w-3xl">
        {section === "notifications" && <NotificationsCard {...props} />}
        {section === "language" && <LanguageCard {...props} />}
        {section === "appearance" && <AppearanceCard {...props} />}
        {section === "privacy" && <PrivacyCard {...props} onEdit={onEdit} />}
        {section === "connected" && <ConnectedCard {...props} />}
        {section === "preferences" && <PreferencesCard {...props} />}
        {section === "about" && <AboutCard />}
      </div>
    );

  return (
    <>
      <SettingsHero />
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-[15.5rem_minmax(0,1fr)] xl:items-start">
        <SettingsNav value={section} onChange={(s) => void navigate({ search: s === "account" ? {} : { section: s } })} />
        <div className="min-w-0 space-y-5">
          {content}
          <div
            className={cn(
              "flex flex-wrap items-center justify-end gap-3",
              dirty && "sticky bottom-3 z-10 rounded-2xl border border-border bg-card/95 p-3 shadow-menu backdrop-blur",
            )}
          >
            {dirty && <p className="me-auto text-sm font-medium text-muted-foreground">{t("settings.unsaved")}</p>}
            <button
              type="button"
              disabled={!dirty}
              onClick={() => {
                setPatch({});
                toast(t("settings.discarded"));
              }}
              className="h-11 rounded-full border border-border bg-card px-6 font-semibold shadow-card transition-colors hover:border-primary-glow disabled:opacity-50"
            >
              {t("settings.discard")}
            </button>
            <button
              type="button"
              disabled={!dirty}
              onClick={save}
              className="flex h-11 items-center gap-2 rounded-full bg-primary-btn px-6 font-semibold text-primary-foreground shadow-pill transition-transform hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0"
            >
              <Check className="h-5 w-5" strokeWidth={2.5} />
              {t("settings.save")}
            </button>
          </div>
        </div>
      </div>
      <EditProfileDialog open={editOpen} onOpenChange={setEditOpen} draft={draft} onApply={(p) => set(p)} />
    </>
  );
}

function EditProfileDialog({
  open,
  onOpenChange,
  draft,
  onApply,
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  draft: Settings;
  onApply: (p: { name: string; email: string }) => void;
}) {
  const { t } = useI18n();
  const profile = useProfile(draft);
  const [form, setForm] = useState({ name: "", email: "" });
  const [errors, setErrors] = useState<ReturnType<typeof validateProfile>>({});

  const handleOpen = (o: boolean) => {
    if (o) {
      setForm({ name: profile.fullName, email: draft.email });
      setErrors({});
    }
    onOpenChange(o);
  };
  if (open && !form.name && !form.email) setForm({ name: profile.fullName, email: draft.email });

  const field = "h-12 w-full rounded-xl border border-input bg-card px-4 shadow-card focus:border-primary-glow focus:outline-none focus:ring-2 focus:ring-ring/30";

  return (
    <PremiumDialog open={open} onOpenChange={handleOpen}>
      <PremiumDialogContent>
        <PremiumDialogHeader icon={UserRound} closeLabel={t("form.close")} title={t("settings.editTitle")} description={t("settings.profileHint")} />
        <PremiumDialogBody>
          <form
            className="space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              const errs = validateProfile(form);
              setErrors(errs);
              if (Object.keys(errs).length) return;
              onApply({ name: form.name.trim(), email: form.email.trim() });
              setForm({ name: "", email: "" });
              onOpenChange(false);
            }}
          >
            <label className="block">
              <span className="mb-1.5 block font-semibold">{t("settings.fullName")}</span>
              <input value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className={cn(field, errors.name && "border-destructive")} />
              {errors.name && <span className="mt-1 block text-sm text-destructive">{t(errors.name)}</span>}
            </label>
            <label className="block">
              <span className="mb-1.5 block font-semibold">{t("settings.email")}</span>
              <input type="email" dir="ltr" value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className={cn(field, errors.email && "border-destructive")} />
              {errors.email && <span className="mt-1 block text-sm text-destructive">{t(errors.email)}</span>}
            </label>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => handleOpen(false)} className="h-11 rounded-full border border-border bg-card px-6 font-semibold">
                {t("settings.cancel")}
              </button>
              <button type="submit" className="h-11 rounded-full bg-primary-btn px-6 font-semibold text-primary-foreground shadow-pill">
                {t("settings.apply")}
              </button>
            </div>
          </form>
        </PremiumDialogBody>
      </PremiumDialogContent>
    </PremiumDialog>
  );
}
