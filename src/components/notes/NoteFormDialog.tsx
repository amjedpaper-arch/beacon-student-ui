import { useEffect, useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { NotebookPen, Pencil, TextQuote, X } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";
import { useI18n } from "@/lib/i18n";
import { NOTE_CATEGORIES, NOTE_CONTENT_MAX, NOTE_TITLE_MAX, noteText, type Note, type NoteCategory } from "@/lib/notes";
import { categoryIcons } from "./note-styles";

type FormState = { title: string; content: string; category: NoteCategory; pinned: boolean };
const emptyForm: FormState = { title: "", content: "", category: "study", pinned: false };

export function NoteFormDialog({
  open,
  onOpenChange,
  note,
  defaultCategory,
  onSubmit,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  note: Note | null;
  defaultCategory?: NoteCategory | undefined;
  onSubmit: (note: Note) => void;
}) {
  const { t, locale, formatDate } = useI18n();
  const [form, setForm] = useState<FormState>(emptyForm);
  const [errors, setErrors] = useState<{ title?: string; content?: string }>({});
  const editing = !!note;

  useEffect(() => {
    if (!open) return;
    if (note) {
      const text = noteText(note, locale);
      setForm({ title: text.title, content: text.content, category: note.category, pinned: !!note.pinned });
    } else setForm({ ...emptyForm, category: defaultCategory ?? "study" });
    setErrors({});
    // Reset only when the dialog opens, not when the language changes mid-edit.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, note]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = form.title.trim();
    const content = form.content.trim();
    const errs: typeof errors = {};
    if (!title) errs.title = t("notes.errTitle");
    else if (title.length > NOTE_TITLE_MAX) errs.title = t("notes.errTitleLong");
    if (content.length > NOTE_CONTENT_MAX) errs.content = t("notes.errContent");
    setErrors(errs);
    if (Object.keys(errs).length) return;

    // Untouched translated sample text keeps its original stored wording.
    const shown = note ? noteText(note, locale) : null;
    const now = new Date().toISOString();
    // A note moved to another category takes that category's colour.
    const keepTone = note?.tone && note.category === form.category ? { tone: note.tone } : {};
    onSubmit({
      ...keepTone,
      ...(note?.archived ? { archived: true } : {}),
      id: note?.id ?? crypto.randomUUID(),
      title: note && shown && title === shown.title ? note.title : title,
      content: note && shown && content === shown.content ? note.content : content,
      category: form.category,
      pinned: form.pinned,
      createdAt: note?.createdAt ?? now,
      updatedAt: now,
    });
    onOpenChange(false);
  };

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-navy/45 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0" />
        <DialogPrimitive.Content className="fixed left-1/2 top-1/2 z-50 flex max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[46rem] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[2rem] border border-border bg-background shadow-2xl data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 focus:outline-none">
          <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
            <div className="relative flex items-center gap-4 border-b border-border bg-card px-5 py-5 md:px-8">
              <div className="pointer-events-none absolute inset-0 bg-modal-wave" />
              <span className="relative hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary shadow-pill sm:flex">
                <NotebookPen className="h-7 w-7" strokeWidth={1.75} />
              </span>
              <div className="relative min-w-0 flex-1 pe-10">
                <DialogPrimitive.Title className="text-2xl font-bold tracking-tight">
                  {editing ? t("notes.formEdit") : t("notes.formCreate")}
                </DialogPrimitive.Title>
                <DialogPrimitive.Description className="mt-0.5 text-[0.9375rem] text-muted-foreground">
                  {note ? t("notes.lastUpdated", { date: formatDate(note.updatedAt, true) }) : t("notes.formSubtitle")}
                </DialogPrimitive.Description>
              </div>
              <DialogPrimitive.Close
                aria-label={t("notes.formClose")}
                className="absolute end-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card shadow-card transition-colors hover:text-primary sm:end-6 sm:top-6"
              >
                <X className="h-5 w-5" />
              </DialogPrimitive.Close>
            </div>

            <div className="min-h-0 flex-1 space-y-4 overflow-y-auto px-5 py-5 md:px-8">
              <div>
                <p className="mb-1.5 font-semibold">
                  {t("notes.formTitle")}
                  <span className="ms-0.5 text-destructive">*</span>
                </p>
                <label className={cn("flex h-12 items-center gap-3 rounded-xl border border-input bg-card px-4 shadow-card focus-within:border-primary-glow focus-within:ring-2 focus-within:ring-ring/30", errors.title && "border-destructive")}>
                  <Pencil className="h-5 w-5 shrink-0 text-muted-foreground" />
                  <input
                    autoFocus
                    value={form.title}
                    maxLength={NOTE_TITLE_MAX + 20}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    placeholder={t("notes.formTitlePh")}
                    className="w-full bg-transparent placeholder:text-muted-foreground focus:outline-none"
                  />
                </label>
                {errors.title && <p className="mt-1.5 text-sm text-destructive">{errors.title}</p>}
              </div>

              <div>
                <p className="mb-1.5 font-semibold">{t("notes.formCategory")}</p>
                <div role="radiogroup" aria-label={t("notes.formCategory")} className="flex flex-wrap gap-2">
                  {NOTE_CATEGORIES.map((c) => {
                    const Icon = categoryIcons[c];
                    const active = form.category === c;
                    return (
                      <button
                        key={c}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setForm((f) => ({ ...f, category: c }))}
                        className={cn(
                          "flex h-11 items-center justify-center gap-2 rounded-xl border px-4 text-sm font-semibold transition-colors",
                          active ? "border-transparent bg-deep-btn text-primary-foreground shadow-pill" : "border-border bg-card hover:border-primary-glow",
                        )}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{t(`notes.cat.${c}`)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="mb-1.5 font-semibold">{t("notes.formContent")}</p>
                <div className={cn("flex gap-3 rounded-xl border border-input bg-card px-4 py-3 shadow-card focus-within:border-primary-glow focus-within:ring-2 focus-within:ring-ring/30", errors.content && "border-destructive")}>
                  <TextQuote className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                  <textarea
                    value={form.content}
                    onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                    placeholder={t("notes.formContentPh")}
                    rows={7}
                    className="min-h-[8rem] w-full resize-y bg-transparent placeholder:text-muted-foreground focus:outline-none"
                  />
                </div>
                <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                  <span className="text-destructive">{errors.content}</span>
                  <span dir="ltr">
                    {form.content.length}/{NOTE_CONTENT_MAX}
                  </span>
                </div>
              </div>

              <label className="flex items-center justify-between gap-3 rounded-xl border border-border bg-card px-4 py-3 font-semibold shadow-card">
                {t("notes.formPin")}
                <Switch checked={form.pinned} onCheckedChange={(v) => setForm((f) => ({ ...f, pinned: v }))} />
              </label>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-border bg-card px-5 py-4 sm:flex-row sm:justify-end md:px-8">
              <DialogPrimitive.Close asChild>
                <button type="button" className="h-11 rounded-full border border-border bg-card px-6 font-semibold transition-colors hover:border-primary-glow">
                  {t("notes.formCancel")}
                </button>
              </DialogPrimitive.Close>
              <button type="submit" className="h-11 rounded-full bg-deep-btn px-7 font-semibold text-primary-foreground shadow-pill transition-transform hover:-translate-y-0.5">
                {editing ? t("notes.formSave") : t("notes.formCreateBtn")}
              </button>
            </div>
          </form>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
