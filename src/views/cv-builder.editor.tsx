"use client";

import { useState } from "react";
import { Link } from "@/lib/router";
import { Eye, Printer } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CvEditor } from "@/components/cv/CvEditor";
import { CvPreview } from "@/components/cv/CvPreview";
import { useCv } from "@/components/cv/useCv";
import { PageIntro, useTx } from "@/components/cv/cv-ui";
import { cvSectionLabels, cvTemplates, validatePersonal, type CvSectionId } from "@/lib/cv";


export function EditorPage() {
  const { tx, ui } = useTx();
  const api = useCv();
  const { state } = api;
  const tpl = cvTemplates.find((t) => t.id === state.templateId) ?? cvTemplates[0]!;
  const [step, setStep] = useState<"profile" | CvSectionId>("profile");
  const [errors, setErrors] = useState<string[]>([]);
  const steps: ("profile" | CvSectionId)[] = ["profile", ...state.data.sections.map((s) => s.id)];
  const label = (s: "profile" | CvSectionId) => (s === "profile" ? tx("Profile", "الملف") : cvSectionLabels[ui][s]);
  const print = () => { const e = validatePersonal(state.data.personal, state.data.language); setErrors(e); if (!e.length) window.print(); };
  const i = steps.indexOf(step);
  return (
    <>
      <PageIntro eyebrow={tx("Editor", "المحرر")} title={tx("Edit your CV", "حرّر سيرتك")} subtitle={tx("Saved automatically in this browser.", "تُحفظ تلقائياً في هذا المتصفح.")}
        actions={<>
          <select value={tpl.id} onChange={(e) => api.setTemplate(e.target.value)} className="h-9 rounded-md border border-input bg-card px-3 text-sm" aria-label={tx("Template", "القالب")}>
            {cvTemplates.map((t) => <option key={t.id} value={t.id}>{t.name[ui]}</option>)}
          </select>
          <Button asChild variant="outline"><Link to="/cv-builder/preview/$templateId" params={{ templateId: tpl.id }}><Eye className="h-4 w-4" />{tx("Preview", "معاينة")}</Link></Button>
          <Button onClick={print}><Printer className="h-4 w-4" />{tx("Print / Save PDF", "طباعة / حفظ PDF")}</Button>
        </>} />
      <div className="-mx-1 overflow-x-auto px-1"><ol className="flex w-max gap-2">
        {steps.map((s, n) => (
          <li key={s}><button type="button" onClick={() => setStep(s)} aria-current={s === step ? "step" : undefined}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm font-semibold ${s === step ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground hover:text-foreground"}`}>
            <span className="text-xs opacity-70">{n + 1}</span>{label(s)}</button></li>
        ))}
      </ol></div>
      {errors.length > 0 && <ul role="alert" className="space-y-1 rounded-xl border border-destructive/40 bg-destructive/10 p-3 text-sm text-destructive">{errors.map((e) => <li key={e}>{e}</li>)}</ul>}
      <div className="grid items-start gap-5 xl:grid-cols-2">
        <div className="space-y-4">
          <CvEditor api={api} ui={ui} photoAllowed={tpl.photo} only={step} />
          <div className="flex justify-between">
            <Button variant="outline" disabled={i === 0} onClick={() => setStep(steps[i - 1]!)}>{tx("Back", "السابق")}</Button>
            <Button disabled={i === steps.length - 1} onClick={() => setStep(steps[i + 1]!)}>{tx("Next", "التالي")}</Button>
          </div>
        </div>
        <div className="bg-cv-desk rounded-3xl p-4 xl:sticky xl:top-4">
          <CvPreview id="cv-print" data={state.data} templateId={tpl.id} showPhoto={tpl.photo && !state.photoHidden[tpl.id]} />
        </div>
      </div>
    </>
  );
}
