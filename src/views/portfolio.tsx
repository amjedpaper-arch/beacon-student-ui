"use client";

import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { Link } from "@/lib/router";
import { ArrowDown, ArrowUp, Award, BarChart3, CircleCheck, Clock, Code2, Eye, EyeOff, Github, GraduationCap, Layers, Mail, MapPin, Share2, Sparkles, Star, X } from "lucide-react";
import { toast } from "sonner";
import { PortfolioHero } from "@/components/portfolio/PortfolioHero";
import { PremiumDialog, PremiumDialogContent } from "@/components/ui/premium-dialog";
import { ToneIcon, useTx } from "@/components/student/kit";
import { badges, profile, skills } from "@/lib/student-demo";
import { student } from "@/lib/dashboard-data";
import { AVATAR_SRC as avatar } from "@/lib/images";
import { cn } from "@/lib/utils";


type Tone = "violet" | "blue" | "green" | "amber" | "pink";
const initial = [
  { id: "p1", icon: Code2, tone: "violet" as Tone, title: { en: "StudyFlow — Student Planner", ar: "منصة تنظيم الدراسة" }, body: { en: "Accessible planner for tasks and deadlines, built for students.", ar: "منظم مهام ومواعيد سهل الاستخدام مصمم للطلاب." }, tech: ["React", "TypeScript"], course: { en: "CS490 Senior Capstone Design", ar: "CS490 تصميم مشروع التخرج" }, status: "approved", featured: true, visible: true },
  { id: "p2", icon: BarChart3, tone: "blue" as Tone, title: { en: "Sales Analytics Dashboard", ar: "لوحة تحليل المبيعات" }, body: { en: "Interactive sales insights with clear charts and filters.", ar: "رؤى مبيعات تفاعلية برسوم وفلاتر واضحة." }, tech: ["Python", "Pandas"], course: { en: "CS450 Machine Learning", ar: "CS450 تعلّم الآلة" }, status: "approved", featured: false, visible: true },
  { id: "p3", icon: Layers, tone: "amber" as Tone, title: { en: "Capstone: Campus Services App", ar: "مشروع التخرج: تطبيق الخدمات الجامعية" }, body: { en: "Team project in progress — architecture phase.", ar: "مشروع فريق قيد التنفيذ — مرحلة البنية." }, tech: ["React", "SQL"], course: { en: "CS490 Senior Capstone Design", ar: "CS490 تصميم مشروع التخرج" }, status: "review", featured: false, visible: false },
];

const chip = "inline-flex h-7 items-center gap-1 rounded-lg px-2.5 text-[0.875rem] font-semibold whitespace-nowrap";
const iconBtn = "flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-card text-foreground shadow-card transition-colors hover:border-primary-glow hover:text-primary disabled:pointer-events-none disabled:opacity-40";
const panel = "min-w-0 rounded-3xl border border-border bg-card p-5 shadow-card animate-fade-up sm:p-6";

export function PortfolioPage() {
  const { tx, ui } = useTx();
  const [items, setItems] = useState(initial);
  const [preview, setPreview] = useState(false);
  const move = (i: number, d: number) => setItems((x) => { const n = [...x]; const [it] = n.splice(i, 1); n.splice(i + d, 0, it!); return n; });
  const toggle = (id: string) => setItems((x) => x.map((y) => (y.id === id ? { ...y, visible: !y.visible } : y)));
  const visible = items.filter((p) => p.visible);
  const top = [...skills].sort((a, b) => b.level - a.level).slice(0, 5);
  const earned = badges.filter((b) => b.earned);
  const share = () => { void navigator.clipboard?.writeText("beacon.example/ghada-ahmed"); toast.success(tx("Sample link copied", "نُسخ الرابط النموذجي"), { description: tx("Your portfolio isn't published — this is a preview link.", "ملف أعمالك غير منشور — هذا رابط للمعاينة.") }); };

  return (
    <>
      <PortfolioHero title={tx("My Portfolio", "ملف أعمالي")} subtitle={tx("Show your best work, skills and achievements in one place.", "اعرض أفضل أعمالك ومهاراتك وإنجازاتك في مكان واحد.")} />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <p className="text-[1rem] text-muted-foreground">{tx(`${visible.length} of ${items.length} projects visible to visitors`, `${visible.length} من ${items.length} مشاريع ظاهرة للزوار`)}</p>
        <div className="flex gap-3 sm:ms-auto">
          <button type="button" onClick={() => setPreview(true)} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full border border-btn-soft-border bg-btn-soft px-6 text-[1.0625rem] font-semibold text-btn-soft-foreground transition-colors hover:border-btn-soft-foreground sm:flex-none">
            <Eye className="h-5 w-5" />{tx("Public preview", "معاينة عامة")}
          </button>
          <button type="button" onClick={share} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full bg-primary-btn px-6 text-[1.0625rem] font-semibold text-primary-foreground shadow-pill transition-transform hover:-translate-y-0.5 sm:flex-none">
            <Share2 className="h-5 w-5" />{tx("Share", "مشاركة")}
          </button>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_22rem]">
        <div className="min-w-0 space-y-5">
          {/* Profile card */}
          <section className={cn(panel, "flex flex-col gap-5 sm:flex-row sm:items-center")}>
            <img src={avatar} alt="" width={96} height={96} className="h-20 w-20 shrink-0 rounded-full ring-4 ring-primary-soft sm:h-24 sm:w-24" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-2xl font-extrabold tracking-tight">{student.fullName[ui]}</h2>
                <span className={cn(chip, "bg-success-soft text-success")}><Sparkles className="h-3.5 w-3.5" />{tx("Open to internships", "متاحة للتدريب")}</span>
              </div>
              <p className="mt-0.5 font-semibold text-primary">{profile.program[ui]}</p>
              <p className="mt-2 text-[1rem] leading-snug text-muted-foreground">{profile.bio[ui]}</p>
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.9375rem]">
                <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4 text-muted-foreground" />{profile.university[ui]}</span>
                <span className="inline-flex items-center gap-1.5" dir="ltr"><Mail className="h-4 w-4 text-muted-foreground" />{profile.email}</span>
                <span className="inline-flex items-center gap-1.5" dir="ltr"><Github className="h-4 w-4 text-muted-foreground" />github.com/ghada-ahmed</span>
              </div>
            </div>
          </section>

          {/* Project showcase */}
          <div className="flex items-end justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{tx("Project showcase", "معرض المشاريع")}</h2>
              <p className="text-muted-foreground">{tx("Reorder projects and choose which ones visitors see.", "رتّب المشاريع واختر ما يراه الزوار.")}</p>
            </div>
            <Link to="/projects" className="shrink-0 text-[0.9375rem] font-semibold text-primary hover:underline">{tx("Manage projects", "إدارة المشاريع")}</Link>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-2">
            {items.map((p, i) => (
              <article key={p.id} className={cn("flex flex-col rounded-3xl border bg-card p-5 shadow-card transition-all animate-fade-up hover:-translate-y-0.5 hover:shadow-pill sm:p-6",
                p.featured ? "border-primary-glow ring-1 ring-primary-glow/40" : "border-border hover:border-primary-glow/60", !p.visible && "opacity-70")}>
                <div className="flex items-start gap-3">
                  <ToneIcon icon={p.icon} tone={p.tone} className="h-12 w-12" />
                  <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                    {p.featured && <span className={cn(chip, "bg-primary-soft text-primary")}><Star className="h-3.5 w-3.5 fill-current" />{tx("Featured", "مميز")}</span>}
                    {p.status === "approved"
                      ? <span className={cn(chip, "bg-success-soft text-success")}><CircleCheck className="h-3.5 w-3.5" />{tx("Evidence approved", "الأدلة معتمدة")}</span>
                      : <span className={cn(chip, "bg-tone-amber-soft text-tone-amber")}><Clock className="h-3.5 w-3.5" />{tx("Under review", "قيد المراجعة")}</span>}
                  </div>
                </div>
                <h3 className="mt-4 text-xl font-bold tracking-tight">{p.title[ui]}</h3>
                <p className="mt-1.5 line-clamp-2 text-[1rem] leading-snug text-muted-foreground">{p.body[ui]}</p>
                <div className="mt-4 rounded-2xl bg-muted p-4">
                  <div className="flex gap-3">
                    <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />
                    <div className="min-w-0"><p className="text-[0.875rem] text-muted-foreground">{tx("Course", "المقرر")}</p><p className="text-[0.9375rem] font-bold">{p.course[ui]}</p></div>
                  </div>
                  <div className="mt-3 flex flex-wrap gap-1.5" dir="ltr">
                    {p.tech.map((t) => <span key={t} className="rounded-lg bg-card px-2.5 py-1 text-xs font-bold text-primary shadow-card">{t}</span>)}
                  </div>
                </div>
                <div className="mt-auto flex items-center gap-2 pt-5">
                  <button type="button" onClick={() => toggle(p.id)} aria-pressed={p.visible}
                    className={cn("inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-full px-5 text-[1rem] font-semibold transition-colors",
                      p.visible ? "bg-continue-btn text-primary-foreground shadow-pill" : "border border-btn-soft-border bg-btn-soft text-btn-soft-foreground hover:border-btn-soft-foreground")}>
                    {p.visible ? <Eye className="h-5 w-5" /> : <EyeOff className="h-5 w-5" />}
                    {p.visible ? tx("Visible", "ظاهر") : tx("Hidden", "مخفي")}
                  </button>
                  <div className="ms-auto flex gap-2">
                    <button type="button" className={iconBtn} aria-label={tx("Move up", "تحريك لأعلى")} disabled={i === 0} onClick={() => move(i, -1)}><ArrowUp className="h-5 w-5" /></button>
                    <button type="button" className={iconBtn} aria-label={tx("Move down", "تحريك لأسفل")} disabled={i === items.length - 1} onClick={() => move(i, 1)}><ArrowDown className="h-5 w-5" /></button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Side column */}
        <aside className="min-w-0 space-y-5">
          <section className={panel}>
            <div className="flex items-center justify-between"><h2 className="text-xl font-bold tracking-tight">{tx("Top skills", "أبرز المهارات")}</h2><Link to="/skills" className="text-sm font-semibold text-primary hover:underline">{tx("All skills", "كل المهارات")}</Link></div>
            <ul className="mt-4 space-y-3.5">
              {top.map((s) => (
                <li key={s.id}>
                  <div className="flex justify-between text-[0.9375rem]"><span className="font-semibold">{s.name[ui]}</span><span className="text-muted-foreground">{s.level}/5</span></div>
                  <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-primary-soft"><div className="h-full rounded-full bg-progress" style={{ width: `${s.level * 20}%` }} /></div>
                </li>
              ))}
            </ul>
          </section>
          <section className={panel}>
            <h2 className="text-xl font-bold tracking-tight">{tx("Education", "التعليم")}</h2>
            <div className="mt-4 flex gap-3 rounded-2xl bg-muted p-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card text-primary shadow-card"><GraduationCap className="h-5 w-5" /></span>
              <div className="min-w-0"><p className="font-bold">{profile.program[ui]}</p><p className="text-sm text-muted-foreground">{profile.university[ui]}</p><p className="mt-1 text-sm font-semibold text-primary" dir="ltr">GPA {profile.gpa}</p></div>
            </div>
          </section>
          <section className={panel}>
            <div className="flex items-center justify-between"><h2 className="text-xl font-bold tracking-tight">{tx("Achievements", "الإنجازات")}</h2><Link to="/achievements" className="text-sm font-semibold text-primary hover:underline">{tx("View all", "عرض الكل")}</Link></div>
            <ul className="mt-4 grid grid-cols-2 gap-2.5">
              {earned.map((b) => (
                <li key={b.id} className="flex flex-col items-center gap-2 rounded-2xl bg-muted p-3 text-center">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-tone-amber-soft text-tone-amber"><Award className="h-5 w-5" /></span>
                  <span className="text-sm font-bold leading-tight">{b.name[ui]}</span>
                </li>
              ))}
            </ul>
          </section>
        </aside>
      </div>

      <PremiumDialog open={preview} onOpenChange={setPreview}>
        <PremiumDialogContent className="p-0 sm:max-w-2xl">
          <div className="bg-search-header px-6 pb-6 pt-7 text-navy-foreground">
            <div className="flex items-start gap-4">
              <div className="min-w-0 flex-1">
                <DialogPrimitive.Title className="text-2xl font-bold">{tx("Public profile preview", "معاينة الملف العام")}</DialogPrimitive.Title>
                <DialogPrimitive.Description className="mt-0.5 text-navy-foreground/80">{tx("How visitors would see it. Not published.", "كما سيراه الزوار. غير منشور.")}</DialogPrimitive.Description>
              </div>
              <DialogPrimitive.Close aria-label={tx("Close", "إغلاق")} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-navy-foreground/20 bg-card/10 text-navy-foreground transition-colors hover:bg-card/20">
                <X className="h-5 w-5" />
              </DialogPrimitive.Close>
            </div>
          </div>
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-6">
            <div className="flex items-center gap-4"><img src={avatar} alt="" className="h-16 w-16 rounded-full ring-4 ring-primary-soft" /><div><p className="text-xl font-extrabold">{student.fullName[ui]}</p><p className="text-muted-foreground">{profile.program[ui]} · {profile.university[ui]}</p></div></div>
            <p>{profile.bio[ui]}</p>
            <div className="flex flex-wrap gap-1.5">{top.map((s) => <span key={s.id} className="rounded-full bg-primary-soft px-3 py-1 text-xs font-bold text-primary">{s.name[ui]}</span>)}</div>
            <div className="grid gap-3 sm:grid-cols-2">{visible.map((p) => <div key={p.id} className="rounded-2xl bg-muted p-4"><p className="font-bold">{p.title[ui]}</p><p className="text-sm text-muted-foreground">{p.body[ui]}</p></div>)}</div>
          </div>
        </PremiumDialogContent>
      </PremiumDialog>
    </>
  );
}
