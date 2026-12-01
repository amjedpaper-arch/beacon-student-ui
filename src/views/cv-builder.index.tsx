"use client";

import { Link } from "@/lib/router";
import { ArrowRight, CheckCircle2, Circle, Eye, FilePlus2, Files, LayoutTemplate, PencilLine, Send, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CvHero } from "@/components/cv/CvHero";
import { useCv } from "@/components/cv/useCv";
import { ProgressRing, SectionHeading, StatusBadge, TemplateThumb, TipCard, useTx } from "@/components/cv/cv-ui";
import { cvCompleteness, cvTemplates, type CvCheck } from "@/lib/cv";
import { cvTips, sampleCv } from "@/lib/cv-demo";
import { resumeStatus } from "@/lib/cv-library";


const checkLabel: Record<CvCheck, [string, string]> = {
  name: ["Full name", "الاسم الكامل"], role: ["Title / role", "المسمى"], email: ["Email", "البريد"], phone: ["Phone", "الهاتف"],
  summary: ["Professional summary", "الملف الشخصي"], experience: ["Experience", "الخبرات"], education: ["Education", "التعليم"], skills: ["Skills", "المهارات"],
};

export function CvHome() {
  const { tx, ui, formatDate } = useTx();
  const api = useCv();
  const { state } = api;
  const tpl = cvTemplates.find((t) => t.id === state.templateId) ?? cvTemplates[0]!;
  const { score, missing } = cvCompleteness(state.data);
  const all = api.library.resumes;
  const recent = [...all].sort((a, b) => b.updated.localeCompare(a.updated)).slice(0, 3);
  const featured = ["ember", "counsel", "technical", "slate"].map((id) => cvTemplates.find((t) => t.id === id)!);
  const stats = [
    { icon: Files, value: all.length, label: tx("Resumes", "سير ذاتية"), tone: "bg-tone-violet-soft text-tone-violet" },
    { icon: Send, value: all.filter((r) => resumeStatus(r.state) === "ready").length, label: tx("Ready to send", "جاهزة للإرسال"), tone: "bg-tone-green-soft text-tone-green" },
    { icon: Eye, value: `${all.length ? Math.round(all.reduce((n, r) => n + cvCompleteness(r.state.data).score, 0) / all.length) : 0}%`, label: tx("Average completion", "متوسط الاكتمال"), tone: "bg-tone-blue-soft text-tone-blue" },
    { icon: LayoutTemplate, value: cvTemplates.length, label: tx("Templates", "قوالب"), tone: "bg-tone-amber-soft text-tone-amber" },
  ];
  const steps = [
    { icon: LayoutTemplate, title: tx("Pick a template", "اختر قالباً"), body: tx("8 designs, English or Arabic.", "8 تصاميم بالعربية أو الإنجليزية.") },
    { icon: PencilLine, title: tx("Fill each step", "املأ كل خطوة"), body: tx("Guided sections with a live A4 preview.", "أقسام موجّهة مع معاينة A4 مباشرة.") },
    { icon: Send, title: tx("Polish & send", "راجع وأرسل"), body: tx("Check the score, then print to PDF.", "راجع النسبة ثم اطبع PDF.") },
  ];

  return (
    <>
      <CvHero title={tx("CV Builder", "منشئ السيرة الذاتية")} subtitle={tx("Create polished, recruiter-ready CVs in minutes — in English or Arabic.", "أنشئ سيرة ذاتية احترافية خلال دقائق — بالعربية أو الإنجليزية.")}>
        <Button asChild><Link to="/cv-builder/editor"><FilePlus2 className="h-4 w-4" />{tx("Create new CV", "إنشاء سيرة جديدة")}</Link></Button>
        <Button asChild variant="outline"><Link to="/cv-builder/templates"><LayoutTemplate className="h-4 w-4" />{tx("Browse templates", "تصفح القوالب")}</Link></Button>
      </CvHero>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ icon: Icon, value, label, tone }) => (
          <div key={label} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-4 shadow-card animate-fade-up">
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${tone}`}><Icon className="h-5 w-5" /></span>
            <div><div className="text-2xl font-extrabold leading-none">{value}</div><div className="mt-1 text-sm text-muted-foreground">{label}</div></div>
          </div>
        ))}
      </section>

      <section className="grid gap-5 xl:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="grid gap-5 overflow-hidden rounded-3xl border border-border bg-card p-5 shadow-card sm:grid-cols-[11rem_minmax(0,1fr)] sm:p-6">
          <Link to="/cv-builder/editor" className="mx-auto w-40 transition-transform hover:-translate-y-1 sm:w-full">
            <TemplateThumb data={state.data} templateId={tpl.id} showPhoto={tpl.photo && !state.photoHidden[tpl.id]} className="shadow-card" />
          </Link>
          <div className="flex min-w-0 flex-col">
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary">{tx("Continue editing", "تابع التحرير")}</p>
            <h2 className="mt-1 truncate text-2xl font-extrabold">{state.data.personal.name || tx("Untitled CV", "سيرة بدون عنوان")}</h2>
            <p className="text-sm text-muted-foreground">{tpl.name[ui]} · {state.data.language === "ar" ? tx("Arabic", "العربية") : tx("English", "الإنجليزية")} · {tx("saved in this browser", "محفوظة في هذا المتصفح")}</p>
            <div className="mt-4 flex items-center gap-4">
              <ProgressRing value={score} size={64} label={tx(`${score}% complete`, `مكتملة ${score}٪`)} />
              <div className="text-sm">
                <p className="font-bold">{score === 100 ? tx("Your CV looks complete!", "سيرتك مكتملة!") : tx(`${missing.length} things left to add`, `بقي ${missing.length} عناصر`)}</p>
                <p className="text-muted-foreground">{tx("Complete every step for a stronger first impression.", "أكمل كل الخطوات لانطباع أقوى.")}</p>
              </div>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm">
              {(Object.keys(checkLabel) as CvCheck[]).map((c) => (
                <li key={c} className={`flex items-center gap-2 ${missing.includes(c) ? "text-muted-foreground" : ""}`}>
                  {missing.includes(c) ? <Circle className="h-4 w-4" /> : <CheckCircle2 className="h-4 w-4 text-success" />}{tx(...checkLabel[c])}
                </li>
              ))}
            </ul>
            <div className="mt-5 flex flex-wrap gap-2">
              <Button asChild><Link to="/cv-builder/editor"><PencilLine className="h-4 w-4" />{tx("Open editor", "فتح المحرر")}</Link></Button>
              <Button asChild variant="outline"><Link to="/cv-builder/preview/$templateId" params={{ templateId: tpl.id }}><Eye className="h-4 w-4" />{tx("Full preview", "معاينة كاملة")}</Link></Button>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-5 shadow-card sm:p-6">
          <div className="flex items-center gap-2"><Sparkles className="h-5 w-5 text-primary" /><h2 className="text-xl font-bold tracking-tight">{tx("How it works", "كيف يعمل")}</h2></div>
          <ol className="mt-4 space-y-4">
            {steps.map(({ icon: Icon, title, body }, i) => (
              <li key={title} className="flex gap-3">
                <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary-soft text-primary"><Icon className="h-5 w-5" /><span className="absolute -end-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-primary text-[0.6875rem] font-bold text-primary-foreground">{i + 1}</span></span>
                <div><p className="font-bold">{title}</p><p className="text-sm text-muted-foreground">{body}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="space-y-3">
        <SectionHeading title={tx("Recently edited", "آخر التعديلات")} subtitle={tx("Your most recently changed CVs.", "أحدث السير التي عدّلتها.")}
          action={<Button asChild variant="ghost" size="sm"><Link to="/cv-builder/resumes">{tx("View all", "عرض الكل")}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" /></Link></Button>} />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {recent.map((r) => (
            <Link key={r.id} to="/cv-builder/editor" onClick={() => api.openResume(r.id)} className="group flex gap-4 rounded-2xl border border-border bg-card p-3 shadow-card transition hover:-translate-y-0.5 hover:border-primary/40">
              <TemplateThumb data={r.state.data} templateId={r.state.templateId} className="w-20 shrink-0" />
              <div className="min-w-0 py-1">
                <h3 className="line-clamp-2 font-bold group-hover:text-primary">{r.title}</h3>
                <p className="truncate text-sm text-muted-foreground">{r.state.data.personal.name}</p>
                <div className="mt-2"><StatusBadge status={resumeStatus(r.state)} /></div>
                <p className="mt-2 text-xs text-muted-foreground">{tx("Edited", "عُدّلت")} {formatDate(r.updated)}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <SectionHeading title={tx("Featured templates", "قوالب مميزة")} subtitle={tx("Hand-tuned A4 layouts that recruiters can scan in seconds.", "تصاميم A4 يقرؤها مسؤول التوظيف في ثوانٍ.")}
          action={<Button asChild variant="ghost" size="sm"><Link to="/cv-builder/templates">{tx("All 8 templates", "كل القوالب الثمانية")}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" /></Link></Button>} />
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {featured.map((t) => (
            <Link key={t.id} to="/cv-builder/preview/$templateId" params={{ templateId: t.id }} className="group rounded-2xl border border-border bg-card p-3 shadow-card transition hover:-translate-y-1 hover:border-primary/50">
              <div className="bg-cv-desk rounded-xl p-3"><TemplateThumb data={sampleCv[t.nativeLanguage]} templateId={t.id} className="shadow-card" /></div>
              <p className="mt-3 font-bold group-hover:text-primary">{t.name[ui]}</p>
              <p className="text-xs capitalize text-muted-foreground">{t.category} · {t.photo ? tx("With photo", "مع صورة") : tx("No photo", "بدون صورة")}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <SectionHeading title={tx("Tips for a stronger CV", "نصائح لسيرة أقوى")} />
        <div className="grid gap-4 md:grid-cols-3">{cvTips.map((t, i) => <TipCard key={i} index={i} title={t.title[ui]} body={t.body[ui]} />)}</div>
      </section>
    </>
  );
}
