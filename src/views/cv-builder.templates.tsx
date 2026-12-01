"use client";

import { useState } from "react";
import { Link, useNavigate } from "@/lib/router";
import { Button } from "@/components/ui/button";
import { useCv } from "@/components/cv/useCv";
import { PageIntro, TemplateThumb, useTx } from "@/components/cv/cv-ui";
import { cvTemplates } from "@/lib/cv";
import { sampleCv } from "@/lib/cv-demo";


export function Gallery() {
  const { tx, ui } = useTx();
  const api = useCv();
  const nav = useNavigate();
  const [cat, setCat] = useState<"all" | "minimal" | "creative" | "classic">("all");
  const list = cvTemplates.filter((t) => cat === "all" || t.category === cat);
  const cats = [["all", tx("All", "الكل")], ["minimal", tx("Minimal", "بسيط")], ["creative", tx("Creative", "إبداعي")], ["classic", tx("Classic", "كلاسيكي")]] as const;
  return (
    <>
      <PageIntro eyebrow={tx("Templates", "القوالب")} title={tx("Template gallery", "معرض القوالب")} subtitle={tx("Eight A4 designs. Pick one — you can switch any time.", "ثمانية تصاميم A4. اختر واحداً ويمكنك التبديل لاحقاً.")} />
      <div className="flex flex-wrap gap-2">{cats.map(([id, l]) => (
        <button key={id} type="button" onClick={() => setCat(id)} aria-pressed={cat === id} className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${cat === id ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card text-muted-foreground"}`}>{l}</button>
      ))}</div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
        {list.map((t) => (
          <div key={t.id} className={`group rounded-3xl border-2 bg-card p-3 shadow-card transition hover:-translate-y-1 ${t.id === api.state.templateId ? "border-primary" : "border-border hover:border-primary/40"}`}>
            <div className="bg-cv-desk rounded-2xl p-4"><TemplateThumb data={sampleCv[t.nativeLanguage]} templateId={t.id} className="shadow-card" /></div>
            <div className="mt-3 flex items-center justify-between gap-2">
              <h3 className="font-bold">{t.name[ui]}</h3>
              {t.id === api.state.templateId && <span className="rounded-full bg-primary-soft px-2 py-0.5 text-xs font-bold text-primary">{tx("In use", "مستخدم")}</span>}
            </div>
            <p className="text-xs capitalize text-muted-foreground">{t.category} · {t.photo ? tx("With photo", "مع صورة") : tx("No photo", "بدون صورة")} · {t.side === "none" ? tx("Single column", "عمود واحد") : tx("Two columns", "عمودان")}</p>
            <div className="mt-3 flex gap-2">
              <Button size="sm" className="flex-1" onClick={() => { api.setTemplate(t.id); void nav({ to: "/cv-builder/editor" }); }}>{tx("Use template", "استخدم القالب")}</Button>
              <Button size="sm" variant="outline" asChild><Link to="/cv-builder/preview/$templateId" params={{ templateId: t.id }}>{tx("Preview", "معاينة")}</Link></Button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
