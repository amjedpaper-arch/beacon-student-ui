"use client";

import { useEffect, useRef, useState } from "react";
import { AlertTriangle, CheckCircle2, Circle, FileText, GitBranch, Image as ImageIcon, Loader2, PlayCircle, Plus, Presentation, Send, Trash2, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PremiumDialog, PremiumDialogBody, PremiumDialogContent, PremiumDialogFooter, PremiumDialogHeader } from "@/components/ui/premium-dialog";
import { Input } from "@/components/ui/input";
import { Meter, useTx } from "@/components/student/kit";
import { useI18n } from "@/lib/i18n";
import { projectText, type Project } from "@/lib/projects";
import { EVIDENCE_KINDS, canSubmit, isValidEvidenceRef, milestoneProgress, reviewOutcome, type EvidenceKind, type ProjectEvidence, type ReviewState } from "@/lib/project-evidence";
import { evidenceFor, simulateReview } from "@/lib/project-evidence-demo";
import { cn } from "@/lib/utils";

const kindIcon: Record<EvidenceKind, typeof FileText> = { repo: GitBranch, demo: PlayCircle, report: FileText, screenshot: ImageIcon, slides: Presentation };

type Props = { project: Project | null; onClose: () => void };

/** Milestones, evidence and a simulated review for one project. All state is local to the dialog; nothing is saved or sent. */
export function ProjectDetailDialog({ project, onClose }: Props) {
  return (
    <PremiumDialog open={!!project} onOpenChange={(o) => !o && onClose()}>
      <PremiumDialogContent className="sm:max-w-2xl">{project && <Body key={project.id} project={project} />}</PremiumDialogContent>
    </PremiumDialog>
  );
}

function Body({ project }: { project: Project }) {
  const { tx, ui } = useTx();
  const { locale } = useI18n();
  const text = projectText(project, locale);
  const [data, setData] = useState<ProjectEvidence>(() => evidenceFor(project));
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<{ kind: EvidenceKind; title: string; ref: string }>({ kind: "repo", title: "", ref: "" });
  const [formError, setFormError] = useState(false);
  const alive = useRef(true);
  // Strict Mode mounts, unmounts and re-mounts effects in development: re-arm the flag on every mount.
  useEffect(() => { alive.current = true; return () => { alive.current = false; }; }, []);

  const locked = data.review === "submitted" || data.review === "approved";
  const kindLabel: Record<EvidenceKind, string> = { repo: tx("Repository", "مستودع"), demo: tx("Live demo", "عرض مباشر"), report: tx("Report", "تقرير"), screenshot: tx("Screenshot", "لقطة شاشة"), slides: tx("Slides", "عرض تقديمي") };
  const reviewLabel: Record<ReviewState, string> = { draft: tx("Draft", "مسودة"), submitted: tx("In review", "قيد المراجعة"), approved: tx("Approved", "معتمد"), changes: tx("Changes requested", "مطلوب تعديلات") };
  const reviewTone: Record<ReviewState, string> = { draft: "bg-muted text-muted-foreground", submitted: "bg-info-soft text-info", approved: "bg-success-soft text-success", changes: "bg-tone-amber-soft text-tone-amber" };
  const reasons = { "no-evidence": tx("Add at least one piece of evidence before submitting.", "أضف دليلاً واحداً على الأقل قبل التسليم."), "no-milestones": tx("This project has no milestones yet.", "لا توجد مراحل لهذا المشروع بعد."), "already-submitted": tx("This project is already submitted.", "تم تسليم هذا المشروع بالفعل.") };

  const toggle = (id: string) => setData((d) => ({ ...d, milestones: d.milestones.map((m) => (m.id === id ? { ...m, done: !m.done } : m)) }));
  const addEvidence = () => {
    if (!form.title.trim() || !isValidEvidenceRef(form.ref)) { setFormError(true); return; }
    setData((d) => ({ ...d, evidence: [...d.evidence, { id: `e${Date.now()}`, kind: form.kind, title: form.title.trim(), ref: form.ref.trim() }] }));
    setForm({ kind: form.kind, title: "", ref: "" });
    setFormError(false);
    setError(null);
    toast.success(tx("Evidence added (sample — nothing is uploaded).", "أُضيف الدليل (نموذج — لا يُرفع شيء)."));
  };
  // Visual mock of an upload zone: it only pre-fills the evidence form with a sample file name. No file is read or sent.
  const pickSample = () => {
    setForm({ kind: "report", title: tx("Sprint report", "تقرير السبرنت"), ref: "sprint-report.pdf" });
    setFormError(false);
    toast(tx("Sample file name filled in — nothing was uploaded.", "تمت تعبئة اسم ملف نموذجي — لم يُرفع أي شيء."));
  };
  const submit = async () => {
    const check = canSubmit(data);
    if (!check.ok) { setError(reasons[check.reason]); return; }
    setError(null);
    setSubmitting(true);
    setData((d) => ({ ...d, review: "submitted" }));
    const result = await simulateReview(reviewOutcome(data.milestones));
    if (!alive.current) return;
    setSubmitting(false);
    setData((d) => ({ ...d, review: result.review, feedback: result.feedback }));
    if (result.review === "approved") toast.success(tx("Approved — you can add it to your portfolio.", "تم الاعتماد — يمكنك إضافته إلى ملف أعمالك."));
    else toast(tx("The reviewer asked for changes.", "طلب المراجع تعديلات."));
  };

  return (
    <>
      <PremiumDialogHeader icon={FileText} closeLabel={tx("Close", "إغلاق")} title={text.title} description={`${project.course ? `${project.course} · ` : ""}${project.status}`} />

      <PremiumDialogBody>
      <div className="flex flex-wrap items-center gap-3">
        <span className={cn("rounded-full px-3 py-1 text-xs font-bold", reviewTone[data.review])}>{reviewLabel[data.review]}</span>
        <div className="flex min-w-40 flex-1 items-center gap-2"><Meter value={milestoneProgress(data.milestones)} tone="green" className="flex-1" /><span className="text-xs font-bold">{milestoneProgress(data.milestones)}%</span></div>
      </div>

      <section aria-labelledby="pd-ms">
        <h3 id="pd-ms" className="mb-2 text-sm font-bold">{tx("Milestones", "المراحل")}</h3>
        <ul className="space-y-1.5">
          {data.milestones.map((m) => (
            <li key={m.id}>
              <button type="button" aria-pressed={m.done} disabled={locked} onClick={() => toggle(m.id)} className="flex w-full items-center gap-2 rounded-xl border border-border bg-card px-3 py-2 text-start text-sm transition hover:border-primary/40 disabled:opacity-60">
                {m.done ? <CheckCircle2 className="h-5 w-5 shrink-0 text-success" /> : <Circle className="h-5 w-5 shrink-0 text-muted-foreground" />}
                <span className={cn(m.done && "text-muted-foreground line-through")}>{m.title[ui]}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="pd-ev">
        <h3 id="pd-ev" className="mb-2 text-sm font-bold">{tx("Evidence", "الأدلة")} <span className="text-muted-foreground">· {data.evidence.length}</span></h3>
        {data.evidence.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-border px-4 py-5 text-center text-sm text-muted-foreground">{tx("No evidence yet. Add a repository, demo, report or screenshot to show your work.", "لا توجد أدلة بعد. أضف مستودعاً أو عرضاً أو تقريراً أو لقطة لإظهار عملك.")}</p>
        ) : (
          <ul className="space-y-1.5">
            {data.evidence.map((e) => { const I = kindIcon[e.kind]; return (
              <li key={e.id} className="flex items-center gap-3 rounded-xl border border-border bg-card px-3 py-2 text-sm">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"><I className="h-4 w-4" /></span>
                <div className="min-w-0 flex-1"><p className="truncate font-semibold">{e.title}</p><p className="truncate text-xs text-muted-foreground" dir="ltr">{kindLabel[e.kind]} · {e.ref}</p></div>
                {!locked && <Button type="button" variant="ghost" size="icon" aria-label={tx("Remove evidence", "إزالة الدليل")} onClick={() => setData((d) => ({ ...d, evidence: d.evidence.filter((x) => x.id !== e.id) }))}><Trash2 className="h-4 w-4" /></Button>}
              </li>); })}
          </ul>
        )}
        {!locked && (
          <button type="button" onClick={pickSample} className="mt-3 flex w-full flex-col items-center gap-1 rounded-2xl border-2 border-dashed border-border px-4 py-5 text-center text-sm text-muted-foreground transition hover:border-primary-glow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
            <UploadCloud className="h-6 w-6 text-primary" />
            <span className="font-semibold text-foreground">{tx("Drop files here or browse", "اسحب الملفات إلى هنا أو تصفّح")}</span>
            <span>{tx("Visual mock only — nothing is uploaded.", "نموذج بصري فقط — لا يُرفع أي شيء.")}</span>
          </button>
        )}
        {!locked && (
          <div className="mt-3 grid gap-2 rounded-2xl bg-muted/50 p-3 sm:grid-cols-[9rem_1fr_1fr_auto]">
            <select aria-label={tx("Evidence type", "نوع الدليل")} value={form.kind} onChange={(e) => setForm((f) => ({ ...f, kind: e.target.value as EvidenceKind }))} className="h-11 rounded-xl border border-border bg-card px-3 text-sm">
              {EVIDENCE_KINDS.map((k) => <option key={k} value={k}>{kindLabel[k]}</option>)}
            </select>
            <Input aria-label={tx("Title", "العنوان")} placeholder={tx("Title", "العنوان")} value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} />
            <Input aria-label={tx("Link or file name", "رابط أو اسم ملف")} placeholder={tx("Link or file name", "رابط أو اسم ملف")} dir="ltr" value={form.ref} onChange={(e) => setForm((f) => ({ ...f, ref: e.target.value }))} />
            <Button type="button" variant="outline" className="h-11" onClick={addEvidence}><Plus className="h-4 w-4" />{tx("Add", "أضف")}</Button>
            {formError && <p role="alert" className="text-sm text-destructive sm:col-span-4">{tx("Enter a title and a link or file name (at least 3 characters).", "أدخل عنواناً ورابطاً أو اسم ملف (3 أحرف على الأقل).")}</p>}
          </div>
        )}
      </section>

      {data.feedback && data.review !== "submitted" && (
        <section className={cn("rounded-2xl border p-4 text-sm", data.review === "approved" ? "border-success/40 bg-success-soft" : "border-tone-amber/40 bg-tone-amber-soft")} aria-live="polite">
          <p className="font-bold">{tx("Reviewer feedback", "ملاحظات المراجع")} · {data.feedback.by[ui]}</p>
          <p className="mt-1">{data.feedback.note[ui]}</p>
        </section>
      )}
      {error && <p role="alert" className="flex items-center gap-2 rounded-2xl bg-destructive/10 px-4 py-2.5 text-sm text-destructive"><AlertTriangle className="h-4 w-4 shrink-0" />{error}</p>}
      </PremiumDialogBody>

      <PremiumDialogFooter className="flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">{tx("Preview only — the review is simulated and nothing is uploaded.", "معاينة فقط — المراجعة محاكاة ولا يُرفع شيء.")}</p>
        <Button className="rounded-full" disabled={submitting || data.review === "approved"} onClick={() => void submit()}>
          {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4 rtl:-scale-x-100" />}
          {submitting ? tx("Sending for review…", "جارٍ الإرسال للمراجعة…") : data.review === "changes" ? tx("Resubmit for review", "أعد التسليم للمراجعة") : tx("Submit for review", "سلّم للمراجعة")}
        </Button>
      </PremiumDialogFooter>
    </>
  );
}
