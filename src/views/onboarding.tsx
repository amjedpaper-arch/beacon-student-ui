"use client";

import { useState } from "react";
import { Link, useNavigate } from "@/lib/router";
import { Check, PartyPopper, Rocket } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Meter, Panel, useTx } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { OnboardingArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { roles, skills } from "@/lib/student-demo";
import { isValidEmail } from "@/lib/student-logic";
import { cn } from "@/lib/utils";


export function OnboardingPage() {
  const { tx, ui } = useTx();
  const { t } = useI18n();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [d, setD] = useState({ name: "", email: "", interests: [] as string[], goal: "", hours: 10 });
  const [error, setError] = useState("");
  const steps = [tx("About you", "عنك"), tx("Interests", "الاهتمامات"), tx("Goal", "الهدف"), tx("Study rhythm", "إيقاع المذاكرة")];
  const done = step === steps.length;
  const check = () => {
    if (step === 0 && !d.name.trim()) return tx("Enter your name to continue.", "أدخل اسمك للمتابعة.");
    if (step === 0 && !isValidEmail(d.email)) return tx("Enter a valid email like name@example.com.", "أدخل بريداً صحيحاً مثل name@example.com.");
    if (step === 1 && d.interests.length === 0) return tx("Pick at least one interest.", "اختر اهتماماً واحداً على الأقل.");
    if (step === 2 && !d.goal) return tx("Choose a goal — you can change it later.", "اختر هدفاً — يمكنك تغييره لاحقاً.");
    return "";
  };
  const next = () => { const e = check(); setError(e); if (!e) setStep((s) => s + 1); };
  return (
    <ArtHero icon={Rocket} eyebrow={t("hero.onboarding.eyebrow")} title={tx("Let's set up your space", "لنجهّز مساحتك")} subtitle={tx("Four quick steps. Nothing is sent anywhere.", "أربع خطوات سريعة. لا يُرسل شيء إلى أي مكان.")} artwork={<OnboardingArt />}>
      <Panel className="mx-auto w-full max-w-2xl">
        <ol className="mb-4 flex flex-wrap gap-2">{steps.map((s, i) => <li key={s} className={cn("flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold", i < step ? "bg-tone-green-soft text-tone-green" : i === step ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")} aria-current={i === step ? "step" : undefined}>{i < step ? <Check className="h-3.5 w-3.5" /> : i + 1}. {s}</li>)}</ol>
        <Meter value={(Math.min(step, steps.length) / steps.length) * 100} />
        <div className="mt-6 min-h-56">
          {step === 0 && <div className="grid gap-4">
            <div><Label htmlFor="ob-name" className="mb-1.5 block">{tx("What should we call you?", "بماذا نناديك؟")}</Label><Input id="ob-name" value={d.name} onChange={(e) => setD({ ...d, name: e.target.value })} /></div>
            <div><Label htmlFor="ob-email" className="mb-1.5 block">{tx("University email", "البريد الجامعي")}</Label><Input id="ob-email" type="email" value={d.email} onChange={(e) => setD({ ...d, email: e.target.value })} /></div></div>}
          {step === 1 && <div><p className="mb-3 font-semibold">{tx("What do you enjoy learning?", "ما الذي تحب تعلّمه؟")}</p><div className="flex flex-wrap gap-2">{skills.map((s) => { const on = d.interests.includes(s.id); return <button key={s.id} type="button" aria-pressed={on} onClick={() => setD({ ...d, interests: on ? d.interests.filter((x) => x !== s.id) : [...d.interests, s.id] })} className={cn("rounded-full border px-3 py-1.5 text-sm font-semibold", on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent")}>{s.name[ui]}</button>; })}</div></div>}
          {step === 2 && <div className="grid gap-2 sm:grid-cols-2">{roles.map((r) => <button key={r.id} type="button" aria-pressed={d.goal === r.id} onClick={() => setD({ ...d, goal: r.id })} className={cn("rounded-2xl border p-4 text-start", d.goal === r.id ? "border-primary bg-primary-soft" : "border-border hover:bg-accent")}><p className="font-bold">{r.title[ui]}</p><p className="text-xs text-muted-foreground">{r.description[ui]}</p></button>)}</div>}
          {step === 3 && <div><Label htmlFor="ob-hours" className="mb-3 block">{tx("Study hours per week", "ساعات المذاكرة أسبوعياً")}: <b>{d.hours}</b></Label><input id="ob-hours" type="range" min={2} max={30} value={d.hours} onChange={(e) => setD({ ...d, hours: Number(e.target.value) })} className="w-full accent-primary" /><p className="mt-2 text-sm text-muted-foreground">{tx("We'll suggest about", "سنقترح حوالي")} {Math.max(1, Math.round(d.hours / 1.5))} {tx("focused sessions a week.", "جلسات مركزة أسبوعياً.")}</p></div>}
          {done && <div className="flex flex-col items-center gap-3 py-6 text-center animate-fade-up"><span className="grid h-16 w-16 place-items-center rounded-2xl bg-tone-amber-soft text-tone-amber"><PartyPopper className="h-8 w-8" /></span><p className="text-xl font-bold">{tx(`You're all set, ${d.name}!`, `كل شيء جاهز يا ${d.name}!`)}</p><p className="text-sm text-muted-foreground">{tx("Your suggestions are ready on the For You page.", "مقترحاتك جاهزة في صفحة مقترحات لك.")}</p></div>}
          {error && <p role="alert" className="mt-3 text-sm text-destructive">{error}</p>}
        </div>
        <div className="mt-4 flex justify-between gap-2">
          {done ? <Button asChild variant="outline"><Link to="/profile">{tx("View profile", "اعرض الملف")}</Link></Button> : <Button variant="outline" disabled={step === 0} onClick={() => { setError(""); setStep((s) => s - 1); }}>{tx("Back", "رجوع")}</Button>}
          {done ? <Button onClick={() => { toast.success(tx("Welcome to Beacon!", "مرحباً بك في Beacon!")); void navigate({ to: "/recommendations" }); }}>{tx("See my suggestions", "اعرض مقترحاتي")}</Button> : <Button onClick={next}>{step === steps.length - 1 ? tx("Finish", "إنهاء") : tx("Next", "التالي")}</Button>}
        </div>
      </Panel>
    </ArtHero>
  );
}
