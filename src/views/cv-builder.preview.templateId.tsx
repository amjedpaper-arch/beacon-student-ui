"use client";

import { useRef, useState } from "react";
import { useParams } from "next/navigation";
import { Link, useNavigate } from "@/lib/router";
import { ChevronLeft, ChevronRight, Expand, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CvPreview } from "@/components/cv/CvPreview";
import { A4_WIDTH } from "@/components/cv/CvPage";
import { useCv } from "@/components/cv/useCv";
import { useTx } from "@/components/cv/cv-ui";
import { cvTemplates } from "@/lib/cv";


export function PreviewPage() {
  const { templateId } = useParams<{ templateId: string }>();
  const { tx, ui } = useTx();
  const api = useCv();
  const nav = useNavigate();
  const [zoom, setZoom] = useState(0.8);
  const box = useRef<HTMLDivElement>(null);
  const i = cvTemplates.findIndex((t) => t.id === templateId);
  const t = cvTemplates[i]!;
  const go = (d: number) => cvTemplates[(i + d + cvTemplates.length) % cvTemplates.length]!.id;
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold">{t.name[ui]}</h1>
          <p className="text-sm capitalize text-muted-foreground">{t.category} · {t.photo ? tx("With photo", "مع صورة") : tx("No photo", "بدون صورة")} · {i + 1}/{cvTemplates.length}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button asChild variant="outline" size="icon" aria-label={tx("Previous", "السابق")}><Link to="/cv-builder/preview/$templateId" params={{ templateId: go(-1) }}><ChevronLeft className="h-4 w-4 rtl:-scale-x-100" /></Link></Button>
          <Button asChild variant="outline" size="icon" aria-label={tx("Next", "التالي")}><Link to="/cv-builder/preview/$templateId" params={{ templateId: go(1) }}><ChevronRight className="h-4 w-4 rtl:-scale-x-100" /></Link></Button>
          <Button variant="outline" size="icon" aria-label={tx("Zoom out", "تصغير")} onClick={() => setZoom((z) => Math.max(0.4, z - 0.1))}><Minus className="h-4 w-4" /></Button>
          <span className="w-12 text-center text-sm font-semibold">{Math.round(zoom * 100)}%</span>
          <Button variant="outline" size="icon" aria-label={tx("Zoom in", "تكبير")} onClick={() => setZoom((z) => Math.min(1.5, z + 0.1))}><Plus className="h-4 w-4" /></Button>
          <Button variant="outline" size="icon" aria-label={tx("Full screen", "ملء الشاشة")} onClick={() => void box.current?.requestFullscreen()}><Expand className="h-4 w-4" /></Button>
          <div className="flex rounded-full border border-border p-1 text-sm">{(["en", "ar"] as const).map((l) => (
            <button key={l} type="button" onClick={() => api.setLanguage(l)} aria-pressed={api.state.data.language === l} className={`rounded-full px-3 py-0.5 font-semibold ${api.state.data.language === l ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>{l === "en" ? "EN" : "ع"}</button>
          ))}</div>
          <Button onClick={() => { api.setTemplate(t.id); void nav({ to: "/cv-builder/editor" }); }}>{tx("Use & edit", "استخدم وحرّر")}</Button>
        </div>
      </div>
      <div ref={box} className="bg-cv-desk overflow-auto rounded-3xl p-6">
        <div style={{ width: A4_WIDTH * zoom }} className="mx-auto shadow-card">
          <CvPreview data={api.state.data} templateId={t.id} showPhoto={t.photo && !api.state.photoHidden[t.id]} maxScale={zoom} />
        </div>
      </div>
    </>
  );
}
