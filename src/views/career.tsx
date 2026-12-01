"use client";

import { Link } from "@/lib/router";
import { Briefcase, CheckCircle2, Circle, FileText, FolderKanban, Target, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ItemCard, Meter, Panel, ProgressRing, SectionHeading, ToneIcon, useTx } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { CareerArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { roles, skillName } from "@/lib/student-demo";
import { useCareerPrefs, useSkills } from "@/components/student/useStudentState";
import { cn } from "@/lib/utils";


export function CareerPage() {
  const { tx, ui } = useTx();
  const { t } = useI18n();
  const { skills } = useSkills();
  const { prefs, patch } = useCareerPrefs();
  const { goal, pace } = prefs;
  const role = roles.find((r) => r.id === goal)!;
  const level = (id: string) => skills.find((s) => s.id === id)?.level ?? 0;
  const roadmap = [
    { when: tx("Fall 2026", "خريف 2026"), title: tx("Strengthen core skills", "قوِّ المهارات الأساسية"), done: true },
    { when: tx("Winter 2026", "شتاء 2026"), title: tx(`Close gap: ${skillName(role.skills[1]!.skill, "en")}`, `سد الفجوة: ${skillName(role.skills[1]!.skill, "ar")}`), done: false, current: true },
    { when: pace === "fast" ? tx("Jan 2027", "يناير 2027") : tx("Spring 2027", "ربيع 2027"), title: tx("Ship a portfolio project", "أنجز مشروعاً لملف أعمالك"), done: false },
    { when: pace === "fast" ? tx("Mar 2027", "مارس 2027") : tx("Summer 2027", "صيف 2027"), title: tx("Apply for internships", "قدّم على التدريب"), done: false },
  ];
  return (
    <ArtHero icon={Briefcase} eyebrow={t("hero.career.eyebrow")} title={tx("Career Journey", "المسار المهني")} subtitle={tx("Pick a target role, see how ready you are and what to do next.", "اختر وظيفتك المستهدفة واعرف جاهزيتك وما الخطوة التالية.")} artwork={<CareerArt />}>
      <div className="grid gap-3 md:grid-cols-3">
        {roles.map((r) => (
          <ItemCard key={r.id} onClick={() => patch({ goal: r.id })} selected={goal === r.id} className="flex items-center gap-3 p-4">
            <ProgressRing value={r.readiness} size={60} />
            <div className="min-w-0"><p className="font-bold">{r.title[ui]}</p><p className="text-xs text-muted-foreground" dir="ltr">{r.salary}</p>{goal === r.id && <p className="text-xs font-bold text-primary">{tx("Current goal", "الهدف الحالي")}</p>}</div>
          </ItemCard>
        ))}
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel>
          <SectionHeading title={tx("Skill gap", "الفجوة المهارية")} subtitle={role.description[ui]} />
          <ul className="mt-4 space-y-3">
            {role.skills.map((s) => { const have = level(s.skill); return (
              <li key={s.skill}><div className="mb-1 flex justify-between text-sm"><span className="font-semibold">{skillName(s.skill, ui)}</span><span className={have >= s.need ? "font-bold text-success" : "text-muted-foreground"}>{have}/{s.need}</span></div>
                <Meter value={(have / s.need) * 100} tone={have >= s.need ? "green" : "amber"} /></li>); })}
          </ul>
          <Button asChild variant="outline" className="mt-4"><Link to="/skills"><TrendingUp className="h-4 w-4" />{tx("Work on skills", "طوّر مهاراتك")}</Link></Button>
        </Panel>
        <Panel>
          <SectionHeading title={tx("Your roadmap", "خريطة طريقك")} action={
            <div className="flex rounded-full border border-border p-0.5 text-xs font-semibold">{(["steady", "fast"] as const).map((p) => <button key={p} type="button" onClick={() => patch({ pace: p })} className={cn("rounded-full px-3 py-1", pace === p && "bg-primary text-primary-foreground")}>{p === "steady" ? tx("Steady", "متوازن") : tx("Fast track", "سريع")}</button>)}</div>} />
          <ol className="relative mt-4 space-y-4 border-s-2 border-border ps-5">
            {roadmap.map((s) => (
              <li key={s.title} className="relative">
                <span className="absolute -start-[1.95rem] top-0.5 grid h-5 w-5 place-items-center rounded-full bg-card">{s.done ? <CheckCircle2 className="h-5 w-5 text-success" /> : <Circle className={cn("h-5 w-5", s.current ? "text-primary" : "text-muted-foreground")} />}</span>
                <p className="text-xs font-bold text-muted-foreground">{s.when}</p><p className={cn("font-semibold", s.current && "text-primary")}>{s.title}</p>
              </li>
            ))}
          </ol>
        </Panel>
      </div>
      <SectionHeading title={tx("Get job-ready", "استعد للعمل")} />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { icon: FolderKanban, tone: "violet" as const, title: tx("Suggested project", "مشروع مقترح"), body: tx("Movie recommender with Python", "نظام توصية أفلام ببايثون"), to: "/projects" as const },
          { icon: FileText, tone: "blue" as const, title: tx("Tailor your CV", "خصّص سيرتك"), body: tx("Use the Technical Focus template", "استخدم قالب التركيز التقني"), to: "/cv-builder" as const },
          { icon: Briefcase, tone: "green" as const, title: tx("Showcase work", "اعرض أعمالك"), body: tx("2 projects ready for your portfolio", "مشروعان جاهزان لملف أعمالك"), to: "/portfolio" as const },
          { icon: Target, tone: "amber" as const, title: tx("Interview prep", "التحضير للمقابلة"), body: tx("Practice DP & system design", "تدرّب على البرمجة الديناميكية وتصميم الأنظمة"), to: "/academic-tasks" as const },
        ].map((c) => <Link key={c.title} to={c.to} className="flex gap-3 rounded-2xl border border-border bg-card p-4 shadow-card transition hover:-translate-y-0.5 hover:border-primary/40"><ToneIcon icon={c.icon} tone={c.tone} /><div><p className="font-bold">{c.title}</p><p className="text-sm text-muted-foreground">{c.body}</p></div></Link>)}
      </div>
    </ArtHero>
  );
}
