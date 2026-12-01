import { useEffect, useState, type ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { CalendarDays, Check, ChevronDown, Code2, FolderKanban, Pencil, TextQuote, Users, X } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Switch } from "@/components/ui/switch";
import { useI18n } from "@/lib/i18n";
import { COURSES, courseName } from "@/lib/tasks";
import {
  PROJECT_CATEGORIES,
  PROJECT_DESCRIPTION_MAX,
  PROJECT_KINDS,
  PROJECT_MEMBERS_MAX,
  PROJECT_STATUSES,
  PROJECT_TITLE_MAX,
  parseTech,
  projectText,
  type Project,
  type ProjectCategory,
  type ProjectKind,
  type ProjectStatus,
} from "@/lib/projects";
import { cn } from "@/lib/utils";
import { categoryArt, kindIcons } from "./project-styles";

type FormState = {
  title: string;
  description: string;
  category: ProjectCategory;
  kind: ProjectKind;
  tech: string;
  members: number;
  status: ProjectStatus;
  progress: number;
  date: string;
  course: string | null;
  featured: boolean;
  portfolioReady: boolean;
};

const today = () => new Date().toISOString().slice(0, 10);
const emptyForm = (): FormState => ({
  title: "",
  description: "",
  category: "Web",
  kind: "personal",
  tech: "",
  members: 1,
  status: "Planning",
  progress: 0,
  date: today(),
  course: null,
  featured: false,
  portfolioReady: false,
});

const field =
  "flex h-12 items-center gap-3 rounded-xl border border-input bg-card px-4 shadow-card focus-within:border-primary-glow focus-within:ring-2 focus-within:ring-ring/30";
const choice = (active: boolean) =>
  cn(
    "flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors",
    active ? "border-transparent bg-deep-btn text-primary-foreground shadow-pill" : "border-border bg-card hover:border-primary-glow",
  );

function Label({ children, required }: { children: ReactNode; required?: boolean }) {
  return (
    <p className="mb-1.5 font-semibold">
      {children}
      {required && <span className="ms-0.5 text-destructive">*</span>}
    </p>
  );
}

export function ProjectFormDialog({
  open,
  onOpenChange,
  project,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  project: Project | null;
  onSubmit: (project: Project) => void;
}) {
  const { t, locale } = useI18n();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<{ title?: string; description?: string }>({});
  const editing = !!project;
  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => setForm((f) => ({ ...f, [k]: v }));

  useEffect(() => {
    if (!open) return;
    if (project) {
      const text = projectText(project, locale);
      setForm({
        title: text.title,
        description: text.description,
        category: project.category,
        kind: project.kind,
        tech: project.tech.join(", "),
        members: project.members,
        status: project.status,
        progress: project.progress,
        date: project.date.slice(0, 10),
        course: project.course,
        featured: project.featured,
        portfolioReady: project.portfolioReady,
      });
    } else setForm(emptyForm());
    setErrors({});
    // Reset only when the dialog opens, not when the language changes mid-edit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, project]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = form.title.trim();
    const description = form.description.trim();
    const errs: typeof errors = {};
    if (!title) errs.title = t("projects.errTitle");
    else if (title.length > PROJECT_TITLE_MAX) errs.title = t("projects.errTitleLong");
    if (description.length > PROJECT_DESCRIPTION_MAX) errs.description = t("projects.errDescription");
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // Untouched translated sample text keeps its original stored wording.
    const shown = project ? projectText(project, locale) : null;
    const status = form.status;
    onSubmit({
      id: project?.id ?? crypto.randomUUID(),
      title: project && shown && title === shown.title ? project.title : title,
      description: project && shown && description === shown.description ? project.description : description,
      category: form.category,
      kind: form.kind,
      tech: parseTech(form.tech),
      members: form.members,
      status,
      progress: status === "Completed" ? 100 : form.progress,
      date: form.date || today(),
      course: form.course,
      featured: form.featured,
      portfolioReady: form.portfolioReady,
      art: project && project.category === form.category ? project.art : categoryArt[form.category],
    });
    onOpenChange(false);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-navy/45 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[48rem] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[2rem] border border-border bg-background shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 focus:outline-none">
          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="relative flex items-center gap-4 border-b border-border bg-card px-5 py-5 md:px-8">
              <div className="pointer-events-none absolute inset-0 bg-modal-wave" />
              <span className="relative hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-pill sm:flex">
                <FolderKanban className="h-7 w-7" strokeWidth={1.75} />
              </span>
              <div className="relative min-w-0 flex-1 pe-10">
                <DialogPrimitive.Title className="text-2xl font-bold tracking-tight">
                  {editing ? t("projects.formEdit") : t("projects.formCreate")}
                </DialogPrimitive.Title>
                <DialogPrimitive.Description className="mt-0.5 text-[0.9375rem] text-muted-foreground">
                  {t("projects.formSubtitle")}
                </DialogPrimitive.Description>
              </div>
              <DialogPrimitive.Close
                aria-label={t("projects.formClose")}
                className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-card transition-colors hover:text-primary sm:end-6 sm:top-6"
              >
                <X className="h-5 w-5" />
              </DialogPrimitive.Close>
            </div>

            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5 md:px-8">
              <div>
                <Label required>{t("projects.formTitle")}</Label>
                <label className={cn(field, errors.title && "border-destructive")}>
                  <Pencil className="h-5 w-5 shrink-0 text-muted-foreground" />
                  <input
                    autoFocus
                    value={form.title}
                    maxLength={PROJECT_TITLE_MAX + 20}
                    onChange={(e) => set("title", e.target.value)}
                    placeholder={t("projects.formTitlePh")}
                    className="w-full bg-transparent placeholder:text-muted-foreground focus:outline-none"
                  />
                </label>
                {errors.title && <p className="mt-1.5 text-sm text-destructive">{errors.title}</p>}
              </div>

              <div>
                <Label>{t("projects.formDescription")}</Label>
                <div className={cn("flex gap-3 rounded-xl border border-input bg-card px-4 py-3 shadow-card focus-within:border-primary-glow focus-within:ring-2 focus-within:ring-ring/30", errors.description && "border-destructive")}>
                  <TextQuote className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                  <textarea
                    value={form.description}
                    onChange={(e) => set("description", e.target.value)}
                    placeholder={t("projects.formDescriptionPh")}
                    rows={3}
                    className="w-full resize-y bg-transparent placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span className="text-destructive">{errors.description}</span>
                  <span dir="ltr">
                    {form.description.length}/{PROJECT_DESCRIPTION_MAX}
                  </span>
                </div>
              </div>

              <div>
                <Label>{t("projects.formCategory")}</Label>
                <div role="radiogroup" aria-label={t("projects.formCategory")} className="flex flex-wrap gap-2">
                  {PROJECT_CATEGORIES.map((c) => (
                    <button key={c} type="button" role="radio" aria-checked={form.category === c} onClick={() => set("category", c)} className={choice(form.category === c)}>
                      {t(`projects.cat.${c}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label>{t("projects.formKind")}</Label>
                <div role="radiogroup" aria-label={t("projects.formKind")} className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {PROJECT_KINDS.map((k) => {
                    const Icon = kindIcons[k];
                    return (
                      <button
                        key={k}
                        type="button"
                        role="radio"
                        aria-checked={form.kind === k}
                        onClick={() => setForm((f) => ({ ...f, kind: k, members: k === "personal" ? 1 : Math.max(2, f.members) }))}
                        className={choice(form.kind === k)}
                      >
                        <Icon className="h-4 w-4 shrink-0" /> {t(`projects.kind.${k}`)}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <Label>{t("projects.formTech")}</Label>
                <label className={field}>
                  <Code2 className="h-5 w-5 shrink-0 text-muted-foreground" />
                  <input
                    value={form.tech}
                    onChange={(e) => set("tech", e.target.value)}
                    placeholder={t("projects.formTechPh")}
                    className="w-full bg-transparent placeholder:text-muted-foreground focus:outline-none"
                  />
                </label>
                <p className="mt-1 text-xs text-muted-foreground">{t("projects.formTechHint")}</p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>{t("projects.formMembers")}</Label>
                  <label className={cn(field, form.kind === "personal" && "opacity-60")}>
                    <Users className="h-5 w-5 shrink-0 text-muted-foreground" />
                    <input
                      type="number"
                      min={1}
                      max={PROJECT_MEMBERS_MAX}
                      disabled={form.kind === "personal"}
                      value={form.members}
                      onChange={(e) => set("members", Number(e.target.value) || 1)}
                      className="w-full bg-transparent focus:outline-none"
                    />
                  </label>
                </div>
                <div>
                  <Label>{t("projects.formDate")}</Label>
                  <label className={field}>
                    <CalendarDays className="h-5 w-5 shrink-0 text-muted-foreground" />
                    <input type="date" value={form.date} onChange={(e) => set("date", e.target.value)} className="w-full bg-transparent focus:outline-none" />
                  </label>
                </div>
              </div>

              <div>
                <Label>{t("projects.formCourse")}</Label>
                <DropdownMenu>
                  <DropdownMenuTrigger className={cn(field, "w-full justify-between text-start font-medium")}>
                    <span className="truncate">{form.course ? courseName(form.course, locale) : t("projects.formNoCourse")}</span>
                    <ChevronDown className="h-4 w-4 shrink-0" />
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="start" className="w-[var(--radix-dropdown-menu-trigger-width)]">
                    {[null, ...COURSES].map((c) => (
                      <DropdownMenuItem key={c ?? "none"} onSelect={() => set("course", c)} className="justify-between">
                        {c ? courseName(c, locale) : t("projects.formNoCourse")}
                        {form.course === c && <Check className="h-4 w-4 text-primary" />}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              <div>
                <Label>{t("projects.formStatus")}</Label>
                <div role="radiogroup" aria-label={t("projects.formStatus")} className="grid grid-cols-3 gap-2">
                  {PROJECT_STATUSES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      role="radio"
                      aria-checked={form.status === s}
                      onClick={() =>
                        setForm((f) => ({
                          ...f,
                          status: s,
                          progress: s === "Completed" ? 100 : f.progress === 100 ? 90 : f.progress,
                        }))
                      }
                      className={choice(form.status === s)}
                    >
                      {t(`projects.status.${s}`)}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between font-semibold">
                  <span>{t("projects.formProgress")}</span>
                  <span>{form.progress}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={5}
                  value={form.progress}
                  aria-label={t("projects.formProgress")}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setForm((f) => ({ ...f, progress: v, status: v === 100 ? "Completed" : f.status === "Completed" ? "In progress" : f.status }));
                  }}
                  className="w-full accent-primary"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <label className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 font-semibold shadow-card">
                  {t("projects.formFeatured")}
                  <Switch checked={form.featured} onCheckedChange={(v) => set("featured", v)} />
                </label>
                <label className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 font-semibold shadow-card">
                  {t("projects.formPortfolio")}
                  <Switch checked={form.portfolioReady} onCheckedChange={(v) => set("portfolioReady", v)} />
                </label>
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-border bg-card px-5 py-4 sm:flex-row sm:justify-end md:px-8">
              <DialogPrimitive.Close asChild>
                <button type="button" className="h-11 rounded-full border border-border bg-card px-6 font-semibold transition-colors hover:border-primary-glow">
                  {t("projects.formCancel")}
                </button>
              </DialogPrimitive.Close>
              <button type="submit" className="h-11 rounded-full bg-deep-btn px-7 font-semibold text-primary-foreground shadow-pill transition-transform hover:-translate-y-0.5">
                {editing ? t("projects.formSave") : t("projects.formCreateBtn")}
              </button>
            </div>
          </form>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
