"use client";

import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { CvPreview } from "@/components/cv/CvPreview";
import { useCv } from "@/components/cv/useCv";
import { DesignOnlyBadge, PageIntro, useTx } from "@/components/cv/cv-ui";
import { cvSectionLabels, cvTemplates } from "@/lib/cv";


const swatches = ["bg-tone-violet", "bg-tone-blue", "bg-tone-green", "bg-tone-amber", "bg-tone-pink"];

export function Settings() {
  const { tx, ui } = useTx();
  const api = useCv();
  const { data, templateId, photoHidden } = api.state;
  const tpl = cvTemplates.find((t) => t.id === templateId) ?? cvTemplates[0]!;
  const [font, setFont] = useState("template");
  const [color, setColor] = useState(0);
  const [density, setDensity] = useState("comfortable");
  const card = "rounded-3xl border border-border bg-card p-5 shadow-card";
  const chip = (on: boolean) => `rounded-full border px-4 py-1.5 text-sm font-semibold ${on ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground"}`;
  return (
    <>
      <PageIntro eyebrow={tx("Appearance", "المظهر")} title={tx("CV settings", "إعدادات السيرة")} subtitle={tx("Language, sections and photo apply now. Style options are a design preview.", "اللغة والأقسام والصورة تُطبّق الآن. خيارات الشكل معاينة تصميم.")} />
      <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="space-y-5">
          <section className={card}><h2 className="mb-3 font-bold">{tx("Resume language", "لغة السيرة")}</h2>
            <div className="flex gap-2">{(["en", "ar"] as const).map((l) => <button key={l} type="button" className={chip(data.language === l)} onClick={() => api.setLanguage(l)}>{l === "en" ? "English" : "العربية"}</button>)}</div></section>
          <section className={card}><h2 className="mb-3 font-bold">{tx("Sections", "الأقسام")}</h2>
            <ul className="grid gap-2 sm:grid-cols-2">{data.sections.map((s) => (
              <li key={s.id} className="flex items-center justify-between rounded-xl border border-border px-3 py-2"><span className="text-sm font-medium">{cvSectionLabels[ui][s.id]}</span><Switch checked={s.visible} onCheckedChange={() => api.toggleSection(s.id)} /></li>
            ))}</ul></section>
          <section className={card}><h2 className="mb-3 font-bold">{tx("Profile photo", "الصورة الشخصية")}</h2>
            {tpl.photo ? <label className="flex items-center gap-3 text-sm"><Switch checked={!photoHidden[tpl.id]} onCheckedChange={api.togglePhoto} />{tx("Show photo on this template", "إظهار الصورة في هذا القالب")}</label>
              : <p className="text-sm text-muted-foreground">{tx("This template has no photo.", "هذا القالب بدون صورة.")}</p>}</section>
          <section className={card}><div className="mb-3 flex items-center justify-between"><h2 className="font-bold">{tx("Typography, color & layout", "الخط واللون والتخطيط")}</h2><DesignOnlyBadge /></div>
            <p className="mb-2 text-sm text-muted-foreground">{tx("Font", "الخط")}</p>
            <div className="mb-4 flex flex-wrap gap-2">{[["template", tx("Template default", "خط القالب")], ["modern", "Modern Sans"], ["serif", "Classic Serif"]].map(([id, l]) => <button key={id} type="button" className={chip(font === id)} onClick={() => setFont(id!)}>{l}</button>)}</div>
            <p className="mb-2 text-sm text-muted-foreground">{tx("Accent color", "لون التمييز")}</p>
            <div className="mb-4 flex gap-2">{swatches.map((s, n) => <button key={s} type="button" aria-label={`${tx("Color", "لون")} ${n + 1}`} onClick={() => setColor(n)} className={`h-9 w-9 rounded-full ${s} ${color === n ? "ring-4 ring-primary/40 ring-offset-2 ring-offset-card" : ""}`} />)}</div>
            <p className="mb-2 text-sm text-muted-foreground">{tx("Spacing", "التباعد")}</p>
            <div className="flex gap-2">{[["compact", tx("Compact", "مضغوط")], ["comfortable", tx("Comfortable", "مريح")]].map(([id, l]) => <button key={id} type="button" className={chip(density === id)} onClick={() => setDensity(id!)}>{l}</button>)}</div>
          </section>
        </div>
        <div className="bg-cv-desk rounded-3xl p-4 xl:sticky xl:top-4"><CvPreview data={data} templateId={tpl.id} showPhoto={tpl.photo && !photoHidden[tpl.id]} /></div>
      </div>
    </>
  );
}
