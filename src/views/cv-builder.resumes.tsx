"use client";

import { useState } from "react";
import { Link, useNavigate } from "@/lib/router";
import { Check, Copy, Eye, FilePlus2, Files, PencilLine, Search, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useCv } from "@/components/cv/useCv";
import { EmptyState, PageIntro, StatusBadge, TemplateThumb, useTx } from "@/components/cv/cv-ui";
import { cvCompleteness } from "@/lib/cv";
import { resumeStatus, type ResumeStatus } from "@/lib/cv-library";


export function Resumes() {
  const { tx, formatDate } = useTx();
  const api = useCv();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [status, setStatus] = useState<"all" | ResumeStatus>("all");
  const list = api.library.resumes.filter((r) => (status === "all" || resumeStatus(r.state) === status) && r.title.toLowerCase().includes(q.toLowerCase()));
  const open = (id: string) => { api.openResume(id); navigate({ to: "/cv-builder/editor" }); };
  const create = () => { api.createResume(tx("Untitled CV", "سيرة بدون عنوان")); navigate({ to: "/cv-builder/editor" }); };
  return (
    <>
      <PageIntro eyebrow={tx("My resumes", "سيري الذاتية")} title={tx("Your CV versions", "نسخ سيرتك")} subtitle={tx("Keep a tailored CV for each application. Saved in this browser.", "احتفظ بسيرة مخصصة لكل طلب. تُحفظ في هذا المتصفح.")}
        actions={<Button onClick={create}><FilePlus2 className="h-4 w-4" />{tx("Create new CV", "إنشاء سيرة")}</Button>} />
      <div className="flex flex-wrap gap-2">
        <div className="relative min-w-56 flex-1"><Search className="absolute start-3 top-2.5 h-4 w-4 text-muted-foreground" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx("Search resumes", "ابحث في السير")} className="ps-9" /></div>
        {(["all", "ready", "review", "draft"] as const).map((s) => (
          <button key={s} type="button" onClick={() => setStatus(s)} aria-pressed={status === s} className={`rounded-full border px-4 text-sm font-semibold ${status === s ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"}`}>
            {{ all: tx("All", "الكل"), ready: tx("Ready", "جاهزة"), review: tx("Review", "مراجعة"), draft: tx("Draft", "مسودة") }[s]}
          </button>
        ))}
      </div>
      {!api.loaded ? null : list.length === 0 ? (
        <EmptyState icon={Files} title={tx("No resumes found", "لا توجد سير")} body={tx("Try another search, or start a new CV from a template.", "جرّب بحثاً آخر أو ابدأ سيرة جديدة من قالب.")}
          action={<Button asChild><Link to="/cv-builder/templates">{tx("Browse templates", "تصفح القوالب")}</Link></Button>} />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {list.map((r) => {
            const { score } = cvCompleteness(r.state.data);
            const isActive = r.id === api.active.id;
            return (
              <article key={r.id} className={`flex gap-4 rounded-2xl border bg-card p-3 shadow-card ${isActive ? "border-primary" : "border-border"}`}>
                <button type="button" onClick={() => open(r.id)} className="w-24 shrink-0" aria-label={tx("Edit", "تحرير")}><TemplateThumb data={r.state.data} templateId={r.state.templateId} /></button>
                <div className="flex min-w-0 flex-1 flex-col">
                  <Input dir="auto" value={r.title} aria-label={tx("CV name", "اسم السيرة")} onChange={(e) => api.renameResume(r.id, e.target.value)} className="h-8 px-2 font-bold" />
                  <p className="mt-1 truncate text-sm text-muted-foreground">{r.state.data.personal.name || tx("No name yet", "بدون اسم")}</p>
                  <div className="mt-2 flex items-center gap-2"><StatusBadge status={resumeStatus(r.state)} />{isActive && <span className="inline-flex items-center gap-1 text-xs font-bold text-primary"><Check className="h-3 w-3" />{tx("Open", "مفتوحة")}</span>}</div>
                  <div className="mt-2 h-1.5 rounded-full bg-muted"><div className="h-full rounded-full bg-primary" style={{ width: `${score}%` }} /></div>
                  <p className="mt-1 text-xs text-muted-foreground">{score}% · {formatDate(r.updated)}</p>
                  <div className="mt-auto flex gap-1 pt-2">
                    <Button variant="ghost" size="icon" aria-label={tx("Edit", "تحرير")} onClick={() => open(r.id)}><PencilLine className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" aria-label={tx("Preview", "معاينة")} onClick={() => { api.openResume(r.id); navigate({ to: "/cv-builder/preview/$templateId", params: { templateId: r.state.templateId } }); }}><Eye className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" aria-label={tx("Duplicate", "نسخ")} onClick={() => { api.duplicateResume(r.id, tx("copy", "نسخة")); toast.success(tx("CV duplicated", "تم نسخ السيرة")); }}><Copy className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" aria-label={tx("Delete", "حذف")} disabled={api.library.resumes.length <= 1}
                      onClick={() => { if (window.confirm(tx(`Delete "${r.title}"?`, `حذف «${r.title}»؟`))) { api.removeResume(r.id); toast.success(tx("CV deleted", "تم حذف السيرة")); } }}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </>
  );
}
