import { ArrowDown, ArrowUp, Eye, EyeOff, ImagePlus, Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { cvSectionLabels, type CvData, type CvSectionId } from "@/lib/cv";
import type { useCv } from "./useCv";

type Api = ReturnType<typeof useCv>;
const simple: CvSectionId[] = ["summary", "coursework"];
const listLike: CvSectionId[] = ["skills", "languages", "additional"];

async function shrinkPhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    const size = 360;
    const s = Math.min(img.width, img.height);
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    canvas.getContext("2d")!.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, size, size);
    return canvas.toDataURL("image/jpeg", 0.85);
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** `only` limits the form to one step: the profile card or a single section. */
export function CvEditor({ api, ui, photoAllowed, only }: { api: Api; ui: "en" | "ar"; photoAllowed: boolean; only?: "profile" | CvSectionId }) {
  const { data } = api.state;
  const ar = ui === "ar";
  const tx = (en: string, a: string) => (ar ? a : en);
  const L = cvSectionLabels[ui];
  const p = data.personal;
  const fields: [keyof CvData["personal"], string, string][] = [
    ["name", "Full name", "الاسم الكامل"], ["role", "Title / role", "المسمى"], ["email", "Email", "البريد"], ["phone", "Phone", "الهاتف"],
    ["location", "Location", "الموقع"], ["website", "Website", "الموقع الشخصي"], ["github", "GitHub", "GitHub"], ["linkedin", "LinkedIn", "LinkedIn"],
  ];
  const photoHidden = !!api.state.photoHidden[api.state.templateId];

  return (
    <div className="space-y-5">
      {(!only || only === "profile") && <section className="rounded-3xl border border-border bg-card p-4 shadow-card animate-fade-up sm:p-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold">{tx("Personal details", "البيانات الشخصية")}</h2>
          <div className="flex rounded-full border border-border p-1 text-sm">
            {(["en", "ar"] as const).map((l) => (
              <button key={l} type="button" onClick={() => api.setLanguage(l)} aria-pressed={data.language === l}
                className={`rounded-full px-3 py-1 font-semibold ${data.language === l ? "bg-primary text-primary-foreground" : "text-muted-foreground"}`}>
                {l === "en" ? tx("CV in English", "السيرة بالإنجليزية") : tx("CV in Arabic", "السيرة بالعربية")}
              </button>
            ))}
          </div>
        </div>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          {p.photo ? <img src={p.photo} alt="" className="h-20 w-20 rounded-full object-cover ring-4 ring-primary-soft" /> : <div className="grid h-20 w-20 place-items-center rounded-full bg-primary-soft text-primary ring-4 ring-background"><ImagePlus className="h-7 w-7" /></div>}
          <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-input px-3 py-2 text-sm font-medium hover:bg-accent">
            <ImagePlus className="h-4 w-4" />{tx("Upload photo", "رفع صورة")}
            <input type="file" accept="image/*" className="sr-only" onChange={async (e) => { const f = e.target.files?.[0]; if (f) api.setPersonal("photo", await shrinkPhoto(f)); e.target.value = ""; }} />
          </label>
          {p.photo && <Button variant="ghost" size="sm" onClick={() => api.setPersonal("photo", "")}>{tx("Remove", "إزالة")}</Button>}
          {photoAllowed ? (
            <Button variant="outline" size="sm" onClick={api.togglePhoto}>{photoHidden ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}{photoHidden ? tx("Show photo on this template", "إظهار الصورة في هذا القالب") : tx("Hide photo on this template", "إخفاء الصورة في هذا القالب")}</Button>
          ) : <span className="text-xs text-muted-foreground">{tx("This template has no photo.", "هذا القالب بدون صورة.")}</span>}
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {fields.map(([key, en, a]) => (
            <div key={key} className="space-y-1">
              <Label htmlFor={`cv-${key}`}>{tx(en, a)}</Label>
              <Input id={`cv-${key}`} value={p[key]} dir="auto" onChange={(e) => api.setPersonal(key, e.target.value)}
                placeholder={["website", "github", "linkedin"].includes(key) ? "https://" : ""} />
            </div>
          ))}
        </div>
      </section>}

      {data.sections.map((s, i) => (!only || only === s.id) && (
        <section key={s.id} className={`rounded-3xl animate-fade-up border border-border bg-card p-4 shadow-card sm:p-5 ${s.visible ? "" : "opacity-60"}`}>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <h2 className="me-auto text-lg font-bold">{L[s.id]} <span className="text-sm font-normal text-muted-foreground">({s.entries.length})</span></h2>
            <Button variant="ghost" size="icon" aria-label={tx("Move section up", "نقل القسم لأعلى")} disabled={i === 0} onClick={() => api.moveSection(i, -1)}><ArrowUp className="h-4 w-4" /></Button>
            <Button variant="ghost" size="icon" aria-label={tx("Move section down", "نقل القسم لأسفل")} disabled={i === data.sections.length - 1} onClick={() => api.moveSection(i, 1)}><ArrowDown className="h-4 w-4" /></Button>
            <Button variant="outline" size="sm" onClick={() => api.toggleSection(s.id)}>{s.visible ? <><EyeOff className="h-4 w-4" />{tx("Hide", "إخفاء")}</> : <><Eye className="h-4 w-4" />{tx("Show", "إظهار")}</>}</Button>
          </div>
          {s.visible && (
            <div className="space-y-3">
              {s.entries.length === 0 && <p className="rounded-xl bg-muted p-3 text-sm text-muted-foreground">{tx("Nothing here yet — add an item.", "لا يوجد شيء بعد — أضف عنصراً.")}</p>}
              {s.entries.map((e, j) => (
                <div key={e.id} className="space-y-2 rounded-2xl border border-border bg-background/60 p-3 transition-shadow focus-within:border-primary/50 focus-within:shadow-card">
                  {simple.includes(s.id) ? (
                    <Textarea dir="auto" rows={3} value={s.id === "summary" ? e.detail : e.title} onChange={(ev) => api.updateEntry(s.id, e.id, s.id === "summary" ? { detail: ev.target.value } : { title: ev.target.value })} placeholder={tx("Write here…", "اكتب هنا…")} />
                  ) : (
                    <div className="grid gap-2 sm:grid-cols-2">
                      <Input dir="auto" value={e.title} placeholder={listLike.includes(s.id) ? tx("Label (e.g. Programming)", "العنوان") : tx("Title", "العنوان")} onChange={(ev) => api.updateEntry(s.id, e.id, { title: ev.target.value })} />
                      {listLike.includes(s.id) ? (
                        <Input dir="auto" value={e.detail} placeholder={tx("Details", "التفاصيل")} onChange={(ev) => api.updateEntry(s.id, e.id, { detail: ev.target.value })} />
                      ) : (
                        <>
                          <Input dir="auto" value={e.organization} placeholder={tx("Organization", "الجهة")} onChange={(ev) => api.updateEntry(s.id, e.id, { organization: ev.target.value })} />
                          <Input dir="auto" value={e.dates} placeholder={tx("Dates", "التاريخ")} onChange={(ev) => api.updateEntry(s.id, e.id, { dates: ev.target.value })} />
                          <Input dir="ltr" value={e.url} placeholder="https://" onChange={(ev) => api.updateEntry(s.id, e.id, { url: ev.target.value })} />
                          <Textarea dir="auto" rows={3} className="sm:col-span-2" value={e.detail} placeholder={tx("One point per line", "نقطة في كل سطر")} onChange={(ev) => api.updateEntry(s.id, e.id, { detail: ev.target.value })} />
                        </>
                      )}
                    </div>
                  )}
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon" aria-label={tx("Move up", "لأعلى")} disabled={j === 0} onClick={() => api.moveEntry(s.id, j, -1)}><ArrowUp className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" aria-label={tx("Move down", "لأسفل")} disabled={j === s.entries.length - 1} onClick={() => api.moveEntry(s.id, j, 1)}><ArrowDown className="h-4 w-4" /></Button>
                    <Button variant="ghost" size="icon" aria-label={tx("Delete", "حذف")} onClick={() => api.removeEntry(s.id, e.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                  </div>
                </div>
              ))}
              <Button variant="outline" size="sm" onClick={() => api.addEntry(s.id)}><Plus className="h-4 w-4" />{tx("Add item", "إضافة عنصر")}</Button>
            </div>
          )}
        </section>
      ))}
    </div>
  );
}
