"use client";

import { useState } from "react";
import { Link } from "@/lib/router";
import { Award, BookOpen, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PremiumDialog, PremiumDialogBody, PremiumDialogContent, PremiumDialogFooter, PremiumDialogHeader } from "@/components/ui/premium-dialog";
import { ItemCard, Meter, Panel, PillTabs, SectionHeading, useTx } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { SkillsArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { courseById, levelNames, resources, type Skill } from "@/lib/student-demo";
import { useSkills } from "@/components/student/useStudentState";
import { cn } from "@/lib/utils";


export function SkillsPage() {
  const { tx, ui } = useTx();
  const { t } = useI18n();
  const { skills: list, setLevel } = useSkills();
  const [cat, setCat] = useState<"all" | Skill["category"]>("all");
  const [open, setOpen] = useState<Skill | null>(null);
  const [assess, setAssess] = useState(0);
  const shown = list.filter((s) => cat === "all" || s.category === cat);
  const gaps = [...list].sort((a, b) => b.target - b.level - (a.target - a.level)).slice(0, 3);
  return (
    <ArtHero icon={Award} eyebrow={t("hero.skills.eyebrow")} title={tx("Skills & progress", "المهارات والتقدم")} subtitle={tx("See where you stand, rate yourself and find the next step for each skill.", "اعرف مستواك وقيّم نفسك واعثر على الخطوة التالية لكل مهارة.")} artwork={<SkillsArt />}>
      <Panel>
        <SectionHeading title={tx("Biggest gaps to close", "أكبر الفجوات")} subtitle={tx("Based on your career goal: ML Engineer.", "بناءً على هدفك المهني: مهندس تعلّم آلة.")} action={<Button asChild variant="ghost" size="sm"><Link to="/learning-paths">{tx("See suggestions", "اعرض المقترحات")}</Link></Button>} />
        <div className="mt-3 grid gap-3 md:grid-cols-3">{gaps.map((s) => <button key={s.id} type="button" onClick={() => setOpen(s)} className="rounded-2xl bg-muted/50 p-3 text-start hover:bg-accent"><p className="font-bold">{s.name[ui]}</p><p className="text-xs text-muted-foreground">{levelNames[s.level]![ui]} → {levelNames[s.target]![ui]}</p><Meter value={(s.level / s.target) * 100} tone="amber" className="mt-2" /></button>)}</div>
      </Panel>
      <PillTabs label={tx("Category", "الفئة")} value={cat} onChange={setCat} options={[{ id: "all", label: tx("All", "الكل") }, { id: "technical", label: tx("Technical", "تقنية") }, { id: "data", label: tx("Data", "بيانات") }, { id: "soft", label: tx("Soft skills", "مهارات شخصية") }]} />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {shown.map((s) => (
          <ItemCard key={s.id} onClick={() => setOpen(s)}>
            <div className="flex items-center justify-between"><h3 className="text-lg font-bold">{s.name[ui]}</h3><span className="rounded-full bg-primary-soft px-2.5 py-1 text-xs font-bold text-primary">{levelNames[s.level]![ui]}</span></div>
            <div className="mt-3 flex gap-1" aria-label={`${s.level}/5`}>{[1, 2, 3, 4, 5].map((n) => <span key={n} className={cn("h-2 flex-1 rounded-full", n <= s.level ? "bg-primary" : n <= s.target ? "bg-primary/25" : "bg-muted")} />)}</div>
            <p className="mt-2 text-xs text-muted-foreground">{tx("Target", "الهدف")}: {levelNames[s.target]![ui]} · {s.courses.map((c) => courseById(c)?.code).join(", ")}</p>
          </ItemCard>
        ))}
      </div>
      <PremiumDialog open={!!open} onOpenChange={(o) => { if (!o) setOpen(null); else setAssess(0); }}>
        <PremiumDialogContent>
          {open && (<>
            <PremiumDialogHeader icon={Award} closeLabel={tx("Close", "إغلاق")} title={open.name[ui]} description={`${tx("Current", "الحالي")}: ${levelNames[open.level]![ui]} · ${tx("Target", "الهدف")}: ${levelNames[open.target]![ui]}`} />
            <PremiumDialogBody>
              <div><p className="mb-2 text-sm font-bold">{tx("Rate yourself", "قيّم نفسك")}</p>
                <div className="flex gap-2">{[1, 2, 3, 4, 5].map((n) => <button key={n} type="button" onClick={() => setAssess(n)} aria-pressed={(assess || open.level) === n} className={cn("h-11 flex-1 rounded-xl border px-1 text-xs font-bold transition-colors", (assess || open.level) === n ? "border-transparent bg-deep-btn text-primary-foreground shadow-pill" : "border-border bg-card hover:border-primary-glow")}>{levelNames[n]![ui]}</button>)}</div></div>
              <div><p className="mb-2 text-sm font-bold">{tx("Related courses", "مقررات مرتبطة")}</p><div className="flex flex-wrap gap-2">{open.courses.map((c) => <Link key={c} to="/courses/$courseId" params={{ courseId: c }} className="rounded-full bg-tone-blue-soft px-3 py-1 text-xs font-bold text-tone-blue">{courseById(c)?.code} {courseById(c)?.name[ui]}</Link>)}</div></div>
              <div><p className="mb-2 text-sm font-bold">{tx("Grow this skill", "طوّر هذه المهارة")}</p>
                <div className="flex flex-col gap-1">
                  {resources.filter((r) => r.skill === open.id).map((r) => <Link key={r.id} to="/resources" className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm hover:bg-accent"><BookOpen className="h-4 w-4 text-primary" />{r.title[ui]}</Link>)}
                  <Link to="/learning-paths" className="flex items-center gap-2 rounded-xl px-2 py-2 text-sm hover:bg-accent"><Sparkles className="h-4 w-4 text-primary" />{tx("Browse matching learning paths", "تصفح المسارات المناسبة")}</Link>
                </div>
              </div>
            </PremiumDialogBody>
            <PremiumDialogFooter>
              <Button variant="outline" className="h-11 rounded-full px-6" onClick={() => setOpen(null)}>{tx("Close", "إغلاق")}</Button>
              <Button className="h-11 rounded-full bg-deep-btn px-7 shadow-pill" disabled={!assess || assess === open.level} onClick={() => { setLevel(open.id, assess); setOpen(null); toast.success(tx("Self-assessment saved on this device.", "حُفظ تقييمك على هذا الجهاز.")); }}>{tx("Save rating", "احفظ التقييم")}</Button>
            </PremiumDialogFooter>
          </>)}
        </PremiumDialogContent>
      </PremiumDialog>
    </ArtHero>
  );
}
