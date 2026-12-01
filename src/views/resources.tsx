"use client";

import { useState } from "react";
import { Bookmark, BookOpen, CheckCircle2, Clock, FileText, GraduationCap, PlayCircle, Search, Library } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PremiumDialog, PremiumDialogBody, PremiumDialogContent, PremiumDialogFooter, PremiumDialogHeader } from "@/components/ui/premium-dialog";
import { EmptyState, PillTabs, ToneIcon, useTx, type Tone } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { ResourcesArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { resources as base, skillName, type Resource } from "@/lib/student-demo";
import { cn } from "@/lib/utils";


const kindIcon = { video: PlayCircle, article: FileText, course: GraduationCap, book: BookOpen };
const kindTone: Record<Resource["kind"], Tone> = { video: "pink", article: "blue", course: "green", book: "amber" };

export function ResourcesPage() {
  const { tx, ui } = useTx();
  const { t } = useI18n();
  const [list, setList] = useState(base);
  const [done, setDone] = useState<string[]>([]);
  const [kind, setKind] = useState<"all" | "saved" | Resource["kind"]>("all");
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Resource | null>(null);
  const shown = list.filter((r) => (kind === "all" || (kind === "saved" ? r.bookmarked : r.kind === kind)) && `${r.title.en} ${r.title.ar}`.toLowerCase().includes(q.toLowerCase()));
  const toggle = (id: string) => setList((l) => l.map((r) => (r.id === id ? { ...r, bookmarked: !r.bookmarked } : r)));
  const label = { video: tx("Video", "فيديو"), article: tx("Article", "مقال"), course: tx("Course", "دورة"), book: tx("Book", "كتاب") };
  return (
    <ArtHero icon={Library} eyebrow={t("hero.resources.eyebrow")} title={tx("Resource library", "مكتبة المصادر")} subtitle={tx("Hand-picked material linked to your courses, skills and learning paths.", "مواد مختارة مرتبطة بمقرراتك ومهاراتك ومساراتك.")} artwork={<ResourcesArt />}>
      <div className="flex flex-wrap items-center gap-3">
        <PillTabs label={tx("Type", "النوع")} value={kind} onChange={setKind} options={[{ id: "all", label: tx("All", "الكل") }, { id: "saved", label: tx("Saved", "المحفوظة"), count: list.filter((r) => r.bookmarked).length }, { id: "video", label: label.video }, { id: "article", label: label.article }, { id: "course", label: label.course }, { id: "book", label: label.book }]} />
        <div className="relative min-w-52 flex-1"><Search className="absolute start-3 top-2.5 h-4 w-4 text-muted-foreground" /><Input value={q} onChange={(e) => setQ(e.target.value)} placeholder={tx("Search resources", "ابحث في المصادر")} className="ps-9" /></div>
      </div>
      {shown.length === 0 ? <EmptyState icon={BookOpen} title={tx("No resources found", "لا توجد مصادر")} body={tx("Try a different filter or search word.", "جرّب فلتراً أو كلمة أخرى.")} action={<Button variant="outline" onClick={() => { setKind("all"); setQ(""); }}>{tx("Clear filters", "مسح الفلاتر")}</Button>} /> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((r) => (
            <article key={r.id} className="flex flex-col rounded-3xl border border-border bg-card p-5 shadow-card">
              <div className="flex items-start gap-3">
                <ToneIcon icon={kindIcon[r.kind]} tone={kindTone[r.kind]} />
                <div className="min-w-0 flex-1"><h3 className="font-bold">{r.title[ui]}</h3><p className="text-xs text-muted-foreground">{label[r.kind]} · {r.source}</p></div>
                <button type="button" aria-label={r.bookmarked ? tx("Remove bookmark", "إزالة الحفظ") : tx("Bookmark", "احفظ")} aria-pressed={r.bookmarked} onClick={() => toggle(r.id)}><Bookmark className={cn("h-5 w-5", r.bookmarked ? "fill-primary text-primary" : "text-muted-foreground")} /></button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 text-xs"><span className="rounded-full bg-primary-soft px-2.5 py-1 font-bold text-primary">{skillName(r.skill, ui)}</span><span className="flex items-center gap-1 text-muted-foreground"><Clock className="h-3 w-3" />{r.minutes} {tx("min", "د")}</span>{done.includes(r.id) && <span className="flex items-center gap-1 font-bold text-success"><CheckCircle2 className="h-3 w-3" />{tx("Completed", "مكتمل")}</span>}</div>
              <Button variant="outline" className="mt-4" onClick={() => setOpen(r)}>{tx("Preview", "معاينة")}</Button>
            </article>
          ))}
        </div>
      )}
      <PremiumDialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <PremiumDialogContent>
          {open && (<>
            <PremiumDialogHeader icon={BookOpen} closeLabel={tx("Close", "إغلاق")} title={open.title[ui]} description={`${label[open.kind]} · ${open.source} · ${open.minutes} ${tx("min", "د")}`} />
            <PremiumDialogBody>
              <div className="grid aspect-video place-items-center rounded-2xl bg-cv-desk text-muted-foreground">{(() => { const I = kindIcon[open.kind]; return <I className="h-12 w-12" />; })()}</div>
              <p className="text-sm text-muted-foreground">{tx("Preview of the resource. In the full product this opens the material from its source.", "معاينة للمصدر. في المنتج الكامل يُفتح من مصدره الأصلي.")}</p>
            </PremiumDialogBody>
            <PremiumDialogFooter>
              <Button variant="outline" className="h-11 rounded-full px-6" onClick={() => toggle(open.id)}>{list.find((r) => r.id === open.id)?.bookmarked ? tx("Saved", "محفوظ") : tx("Save", "احفظ")}</Button>
              <Button disabled={done.includes(open.id)} className="h-11 rounded-full bg-deep-btn px-7 shadow-pill" onClick={() => { setDone((d) => [...d, open.id]); setOpen(null); toast.success(tx(`Marked as completed: ${open.title.en} (sample — nothing is saved).`, `تم وضع علامة مكتمل: ${open.title.ar} (نموذج — لا يُحفظ شيء).`)); }}><CheckCircle2 className="h-4 w-4" />{tx("Mark complete", "تم الإكمال")}</Button>
            </PremiumDialogFooter>
          </>)}
        </PremiumDialogContent>
      </PremiumDialog>
    </ArtHero>
  );
}
