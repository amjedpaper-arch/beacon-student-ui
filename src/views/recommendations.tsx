"use client";

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "@/lib/router";
import { Bookmark, RefreshCw, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PremiumDialog, PremiumDialogBody, PremiumDialogContent, PremiumDialogFooter, PremiumDialogHeader } from "@/components/ui/premium-dialog";
import { EmptyState, Meter, Panel, PillTabs, useTx } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { RecommendationsArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { useSkills } from "@/components/student/useStudentState";
import { CardGridSkeleton } from "@/components/student/states";
import { levelNames, recommendations, type RecKind, type Recommendation } from "@/lib/student-demo";
import { cn } from "@/lib/utils";


export function RecsPage() {
  const { tx, ui } = useTx();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [list, setList] = useState(recommendations);
  const { skills } = useSkills();
  const [filter, setFilter] = useState<"all" | "saved" | RecKind>("all");
  const [saved, setSaved] = useState<string[]>([]);
  const [open, setOpen] = useState<Recommendation | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const kindLabel: Record<RecKind, string> = { course: tx("Courses", "مقررات"), skill: tx("Skills", "مهارات"), resource: tx("Resources", "مصادر"), path: tx("Paths", "مسارات"), project: tx("Projects", "مشاريع"), role: tx("Careers", "وظائف") };
  const kinds = Array.from(new Set(list.map((r) => r.kind)));
  const active = filter === "all" || filter === "saved" || kinds.includes(filter) ? filter : "all";
  const shown = list.filter((r) => active === "all" || (active === "saved" ? saved.includes(r.id) : r.kind === active));
  const gaps = [...skills].sort((a, b) => b.target - b.level - (a.target - a.level)).slice(0, 2);
  const toggleSave = (id: string) => setSaved((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  // Simulated refresh: shows the loading skeleton briefly, then restores the sample suggestions. No request is made.
  const refresh = () => {
    setRefreshing(true);
    timer.current = setTimeout(() => { setList(recommendations); setFilter("all"); setRefreshing(false); toast.success(tx("Suggestions refreshed (sample data).", "تم تحديث المقترحات (بيانات نموذجية).")); }, 900);
  };
  return (
    <ArtHero icon={Sparkles} eyebrow={t("hero.recommendations.eyebrow")} title={tx("Suggestions for you", "مقترحات لك")} subtitle={tx("Based on your goal, skills and deadlines.", "بناءً على هدفك ومهاراتك ومواعيدك.")} artwork={<RecommendationsArt />}
      actions={<Button variant="outline" className="rounded-full" disabled={refreshing} onClick={refresh}><RefreshCw className={refreshing ? "h-4 w-4 animate-spin" : "h-4 w-4"} />{tx("Refresh suggestions", "حدّث المقترحات")}</Button>}>
      {kinds.length > 1 && <PillTabs label={tx("Suggestion type", "نوع المقترح")} value={active} onChange={setFilter} options={[{ id: "all", label: tx("All", "الكل"), count: list.length }, { id: "saved", label: tx("Saved", "المحفوظة"), count: list.filter((r) => saved.includes(r.id)).length }, ...kinds.map((k) => ({ id: k, label: kindLabel[k], count: list.filter((r) => r.kind === k).length }))]} />}
      {refreshing ? <CardGridSkeleton count={4} className="xl:grid-cols-2" /> : list.length === 0 ? <EmptyState icon={Sparkles} title={tx("No suggestions left", "لا مقترحات متبقية")} body={tx("You've reviewed everything for now. Refresh to see the sample suggestions again.", "راجعت كل شيء حالياً. حدّث لعرض المقترحات النموذجية مجدداً.")} action={<Button className="rounded-full" onClick={refresh}><RefreshCw className="h-4 w-4" />{tx("Refresh suggestions", "حدّث المقترحات")}</Button>} /> : shown.length === 0 ? <EmptyState icon={Bookmark} title={tx("Nothing saved yet", "لا يوجد محفوظ بعد")} body={tx("Use Save on a suggestion to keep it here for later.", "استخدم زر الحفظ على أي مقترح لتجده هنا لاحقاً.")} action={<Button variant="outline" onClick={() => setFilter("all")}>{tx("Show all suggestions", "عرض كل المقترحات")}</Button>} /> :
      <div className="grid gap-4 md:grid-cols-2">{shown.map((r) => (
        <Panel key={r.id}>
          <p className="flex items-center justify-between text-xs font-bold text-primary"><span>{r.match}% {tx("match", "تطابق")}</span><span className="rounded-full bg-primary-soft px-2 py-0.5">{kindLabel[r.kind]}</span></p>
          <h3 className="text-lg font-bold">{r.title[ui]}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{tx("Why this?", "لماذا هذا؟")} {r.reason[ui]}</p>
          <div className="mt-3 flex gap-2"><Button size="sm" onClick={() => setOpen(r)}>{tx("Review", "استعرض")}</Button><Button size="sm" variant="outline" aria-pressed={saved.includes(r.id)} onClick={() => toggleSave(r.id)}><Bookmark className={cn("h-4 w-4", saved.includes(r.id) && "fill-current")} />{saved.includes(r.id) ? tx("Saved", "محفوظ") : tx("Save", "احفظ")}</Button><Button size="sm" variant="outline" onClick={() => { setList((l) => l.filter((x) => x.id !== r.id)); setSaved((v) => v.filter((x) => x !== r.id)); }}>{tx("Dismiss", "تجاهل")}</Button></div>
        </Panel>))}</div>}

      <PremiumDialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <PremiumDialogContent>
          {open && <>
            <PremiumDialogHeader icon={Sparkles} closeLabel={tx("Close", "إغلاق")} title={open.title[ui]} description={`${kindLabel[open.kind]} · ${tx("Sample suggestion", "مقترح نموذجي")}`} />
            <PremiumDialogBody className="space-y-4 text-sm">
              <div><p className="mb-1 flex justify-between font-bold"><span>{tx("Relevance", "درجة الصلة")}</span><span>{open.match}%</span></p><Meter value={open.match} /></div>
              <div><p className="mb-1 font-bold">{tx("Why this?", "لماذا هذا؟")}</p><p className="text-muted-foreground">{open.reason[ui]}</p></div>
              <div><p className="mb-2 font-bold">{tx("Skill-gap insight", "رؤية الفجوة المهارية")}</p>
                <ul className="space-y-2">{gaps.map((s) => <li key={s.id}><p className="flex justify-between"><span className="font-semibold">{s.name[ui]}</span><span className="text-muted-foreground">{levelNames[s.level]?.[ui]} → {levelNames[s.target]?.[ui]}</span></p><Meter className="mt-1" tone="amber" value={(s.level / s.target) * 100} /></li>)}</ul></div>
              <p className="rounded-2xl bg-info-soft px-3 py-2 text-info">{tx("Scores and reasons are sample examples — no real analysis is run.", "الدرجات والأسباب أمثلة نموذجية — لا يُجرى أي تحليل حقيقي.")}</p>
            </PremiumDialogBody>
            <PremiumDialogFooter>
              <Button variant="outline" className="h-11 rounded-full px-6" onClick={() => toggleSave(open.id)}><Bookmark className={cn("h-4 w-4", saved.includes(open.id) && "fill-current")} />{saved.includes(open.id) ? tx("Saved", "محفوظ") : tx("Save", "احفظ")}</Button>
              <Button className="h-11 rounded-full bg-deep-btn px-7 shadow-pill" onClick={() => { const link = open.link; setOpen(null); void navigate({ href: link }); }}>{tx("Open", "افتح")}</Button>
            </PremiumDialogFooter>
          </>}
        </PremiumDialogContent>
      </PremiumDialog>
    </ArtHero>
  );
}
