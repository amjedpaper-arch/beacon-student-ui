"use client";

import { useEffect, useState } from "react";
import { Link } from "@/lib/router";
import { Camera, GraduationCap, Mail, Sparkles, Target, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AVATAR_SRC as avatar } from "@/lib/images";
import { Panel, ProgressRing, SampleNote, SectionHeading, useTx } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { ProfileArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { profile, roles, skills } from "@/lib/student-demo";
import { isValidEmail, profileCompletion } from "@/lib/student-logic";
import { cn } from "@/lib/utils";


export function ProfilePage() {
  const { tx, ui } = useTx();
  const { t } = useI18n();
  const [f, setF] = useState({ name: ui === "ar" ? "غادة أحمد" : "Ghada Ahmed", email: profile.email, program: profile.program[ui], bio: profile.bio[ui], interests: profile.interests, goal: profile.goal, photo: true });
  // Saved language loads after the first render; swap untouched sample text to it.
  useEffect(() => {
    const other = ui === "ar" ? "en" : "ar";
    setF((p) => ({
      ...p,
      name: p.name === (other === "ar" ? "غادة أحمد" : "Ghada Ahmed") ? (ui === "ar" ? "غادة أحمد" : "Ghada Ahmed") : p.name,
      program: p.program === profile.program[other] ? profile.program[ui] : p.program,
      bio: p.bio === profile.bio[other] ? profile.bio[ui] : p.bio,
    }));
  }, [ui]);
  const [touched, setTouched] = useState(false);
  const pct = profileCompletion(f);
  const errors = { name: !f.name.trim() ? tx("Enter your name.", "أدخل اسمك.") : "", email: !isValidEmail(f.email) ? tx("Enter a valid email like name@example.com.", "أدخل بريداً صحيحاً مثل name@example.com.") : "" };
  const missing = [!f.bio.trim() && tx("Add a short bio", "أضف نبذة قصيرة"), f.interests.length === 0 && tx("Pick at least one interest", "اختر اهتماماً واحداً على الأقل"), !f.goal && tx("Choose a career goal", "اختر هدفاً مهنياً"), !f.photo && tx("Add a photo", "أضف صورة")].filter(Boolean) as string[];
  const toggle = (id: string) => setF((p) => ({ ...p, interests: p.interests.includes(id) ? p.interests.filter((x) => x !== id) : [...p.interests, id] }));
  const save = () => { setTouched(true); if (errors.name || errors.email) { toast.error(tx("Please fix the highlighted fields.", "يرجى تصحيح الحقول المحددة.")); return; } toast.success(tx("Profile saved for this visit.", "حُفظ ملفك لهذه الزيارة.")); };
  return (
    <ArtHero icon={UserRound} eyebrow={t("hero.profile.eyebrow")} title={tx("Your profile", "ملفك الشخصي")} subtitle={tx("Keep this up to date so suggestions fit you.", "حدّثه باستمرار لتناسبك المقترحات.")} artwork={<ProfileArt />} actions={<Button asChild variant="outline"><Link to="/onboarding">{tx("Replay welcome tour", "أعد جولة الترحيب")}</Link></Button>}>
      <SampleNote />
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <Panel>
          <div className="flex flex-wrap items-center gap-4">
            <div className="relative">
              {f.photo ? <img src={avatar} alt="" className="h-20 w-20 rounded-full ring-4 ring-primary-soft" /> : <span className="grid h-20 w-20 place-items-center rounded-full bg-muted text-2xl font-bold">{f.name.trim().charAt(0) || "?"}</span>}
              <button type="button" aria-label={f.photo ? tx("Remove photo", "إزالة الصورة") : tx("Add photo", "إضافة صورة")} onClick={() => setF((p) => ({ ...p, photo: !p.photo }))} className="absolute -bottom-1 -end-1 grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground"><Camera className="h-4 w-4" /></button>
            </div>
            <div className="min-w-0"><p className="text-xl font-bold">{f.name || tx("Your name", "اسمك")}</p><p className="text-sm text-muted-foreground">{profile.university[ui]} · {profile.year[ui]}</p><p className="text-sm text-muted-foreground">GPA {profile.gpa}</p></div>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field id="name" label={tx("Full name", "الاسم الكامل")} error={touched ? errors.name : ""}><Input id="name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} aria-invalid={touched && !!errors.name} /></Field>
            <Field id="email" label={tx("Email", "البريد الإلكتروني")} error={touched ? errors.email : ""}><Input id="email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} aria-invalid={touched && !!errors.email} /></Field>
            <Field id="program" label={tx("Program", "البرنامج")}><Input id="program" value={f.program} onChange={(e) => setF({ ...f, program: e.target.value })} /></Field>
            <Field id="goal" label={tx("Career goal", "الهدف المهني")}>
              <select id="goal" value={f.goal} onChange={(e) => setF({ ...f, goal: e.target.value })} className="h-10 w-full rounded-md border border-input bg-background px-3 text-sm">
                <option value="">{tx("Not decided yet", "لم أقرر بعد")}</option>
                {roles.map((r) => <option key={r.id} value={r.id}>{r.title[ui]}</option>)}
              </select>
            </Field>
            <div className="sm:col-span-2"><Field id="bio" label={tx("Short bio", "نبذة قصيرة")}><Textarea id="bio" rows={3} maxLength={240} value={f.bio} onChange={(e) => setF({ ...f, bio: e.target.value })} /><p className="mt-1 text-end text-xs text-muted-foreground">{f.bio.length}/240</p></Field></div>
          </div>
          <div className="mt-4"><p className="mb-2 text-sm font-semibold">{tx("Interests", "الاهتمامات")}</p>
            <div className="flex flex-wrap gap-2">{skills.map((s) => <button key={s.id} type="button" aria-pressed={f.interests.includes(s.id)} onClick={() => toggle(s.id)} className={cn("rounded-full border px-3 py-1.5 text-sm font-semibold", f.interests.includes(s.id) ? "border-primary bg-primary text-primary-foreground" : "border-border hover:bg-accent")}>{s.name[ui]}</button>)}</div></div>
          <div className="mt-6 flex justify-end"><Button onClick={save}>{tx("Save profile", "احفظ الملف")}</Button></div>
        </Panel>
        <div className="flex flex-col gap-4">
          <Panel>
            <SectionHeading title={tx("Profile completion", "اكتمال الملف")} />
            <div className="mt-4 flex items-center gap-4"><ProgressRing value={pct} size={84} /><p className="text-sm text-muted-foreground">{pct === 100 ? tx("Your profile is complete. Nice!", "ملفك مكتمل. أحسنت!") : tx("A complete profile gives better suggestions.", "الملف المكتمل يعطي مقترحات أفضل.")}</p></div>
            {missing.length > 0 && <ul className="mt-4 space-y-1 text-sm">{missing.map((m) => <li key={m} className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-tone-amber" />{m}</li>)}</ul>}
          </Panel>
          <Panel>
            <SectionHeading title={tx("At a glance", "لمحة سريعة")} />
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-center gap-2"><GraduationCap className="h-4 w-4 text-primary" />{f.program || "—"}</li>
              <li className="flex min-w-0 items-center gap-2"><Mail className="h-4 w-4 shrink-0 text-primary" /><span className="truncate">{f.email || "—"}</span></li>
              <li className="flex items-center gap-2"><Target className="h-4 w-4 text-primary" />{roles.find((r) => r.id === f.goal)?.title[ui] ?? tx("No goal yet", "لا يوجد هدف بعد")}</li>
              <li className="flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" />{f.interests.length} {tx("interests", "اهتمامات")}</li>
            </ul>
          </Panel>
        </div>
      </div>
    </ArtHero>
  );
}

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return <div><Label htmlFor={id} className="mb-1.5 block">{label}</Label>{children}{error && <p role="alert" className="mt-1 text-xs text-destructive">{error}</p>}</div>;
}
