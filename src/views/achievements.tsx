"use client";

import { useState } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { BookOpen, Code, Flame, Heart, PartyPopper, Star, Target, Trophy, Zap, Lock } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { PremiumDialog, PremiumDialogBody, PremiumDialogContent, PremiumDialogFooter, PremiumDialogHeader } from "@/components/ui/premium-dialog";
import { Meter, Panel, PillTabs, StatCard, ToneIcon, useTx } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { AchievementsArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { badges, gamify, type Badge, type Challenge } from "@/lib/student-demo";
import { useChallenges } from "@/components/student/useStudentState";
import { levelProgress } from "@/lib/student-logic";
import { cn } from "@/lib/utils";


const icons: Record<Badge["icon"], typeof Star> = { flame: Flame, star: Star, trophy: Trophy, book: BookOpen, target: Target, zap: Zap, heart: Heart, code: Code };

export function AchievementsPage() {
  const { tx, ui } = useTx();
  const { t } = useI18n();
  const { list, points, replace } = useChallenges();
  const [tab, setTab] = useState<Challenge["status"]>("active");
  const [open, setOpen] = useState<Challenge | null>(null);
  const [celebrate, setCelebrate] = useState<Challenge | null>(null);
  const shown = list.filter((c) => c.status === tab);
  const earned = badges.filter((b) => b.earned).length;

  const update = (c: Challenge) => { replace(c); setOpen(c); };
  const join = (c: Challenge) => { update({ ...c, status: "active" }); toast.success(tx("Challenge joined!", "انضممت للتحدي!")); };
  const step = (c: Challenge) => {
    const progress = Math.min(c.goal, c.progress + 1);
    if (progress === c.goal) {
      replace({ ...c, progress, status: "completed" });
      setOpen(null); setCelebrate(c);
    } else update({ ...c, progress });
  };

  return (
    <ArtHero icon={Trophy} eyebrow={t("hero.achievements.eyebrow")} title={tx("Your achievements", "إنجازاتك")} subtitle={tx("Earn points, unlock badges and take on challenges.", "اجمع النقاط وافتح الشارات وخض التحديات.")} artwork={<AchievementsArt />}>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon={Star} tone="violet" value={points} label={tx("Points", "نقاط")} />
        <StatCard icon={Trophy} tone="amber" value={gamify.level} label={tx("Level", "المستوى")} />
        <StatCard icon={Flame} tone="pink" value={gamify.streak} label={tx(`Day streak · best ${gamify.bestStreak}`, `أيام متتالية · الأفضل ${gamify.bestStreak}`)} />
        <StatCard icon={Target} tone="green" value={`#${gamify.rank}`} label={tx("Class rank", "الترتيب في الدفعة")} />
      </div>

      <Panel className="bg-notes-hero">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div><p className="text-sm font-semibold text-muted-foreground">{tx("Level", "المستوى")} {gamify.level} → {gamify.level + 1}</p><p className="text-2xl font-extrabold">{points} / {gamify.nextLevel}</p></div>
          <p className="text-sm text-muted-foreground">{tx(`${Math.max(0, gamify.nextLevel - points)} points to go`, `باقي ${Math.max(0, gamify.nextLevel - points)} نقطة`)}</p>
        </div>
        <Meter className="mt-3 h-3" value={levelProgress(points, gamify.nextLevel)} />
      </Panel>

      <section>
        <h2 className="mb-3 text-xl font-bold tracking-tight">{tx("Badges", "الشارات")} <span className="text-muted-foreground">· {earned}/{badges.length}</span></h2>
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {badges.map((b) => {
            const Icon = b.earned ? icons[b.icon] : Lock;
            return (
              <Panel key={b.id} className={cn("flex flex-col items-center text-center", !b.earned && "bg-muted/40")}>
                <ToneIcon icon={Icon} tone={b.earned ? "amber" : "violet"} className={cn("h-14 w-14 rounded-2xl", !b.earned && "opacity-50")} />
                <p className="mt-3 font-bold">{b.name[ui]}</p>
                <p className="text-xs text-muted-foreground">{b.description[ui]}</p>
                <span className={cn("mt-2 rounded-full px-2.5 py-0.5 text-xs font-semibold", b.earned ? "bg-success-soft text-success" : "bg-muted text-muted-foreground")}>{b.earned ? tx("Earned", "مكتسبة") : tx("Locked", "مقفلة")}</span>
              </Panel>
            );
          })}
        </div>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="text-xl font-bold tracking-tight">{tx("Challenges", "التحديات")}</h2>
        <PillTabs label={tx("Challenge status", "حالة التحدي")} value={tab} onChange={setTab} options={[
          { id: "active", label: tx("Active", "نشطة"), count: list.filter((c) => c.status === "active").length },
          { id: "available", label: tx("Available", "متاحة"), count: list.filter((c) => c.status === "available").length },
          { id: "completed", label: tx("Completed", "مكتملة"), count: list.filter((c) => c.status === "completed").length },
        ]} />
        {shown.length === 0 ? <Panel className="text-center text-muted-foreground">{tx("Nothing here yet.", "لا شيء هنا بعد.")}</Panel> : (
          <div className="grid gap-3 md:grid-cols-2">
            {shown.map((c) => (
              <button key={c.id} type="button" onClick={() => setOpen(c)} className="rounded-3xl border border-border bg-card p-5 text-start shadow-card transition hover:-translate-y-0.5 hover:border-primary-glow">
                <div className="flex justify-between gap-2"><p className="font-bold">{c.title[ui]}</p><span className="rounded-full bg-primary-soft px-2.5 py-0.5 text-xs font-bold text-primary">+{c.points}</span></div>
                <p className="mt-1 text-sm text-muted-foreground">{c.description[ui]}</p>
                <Meter className="mt-3" tone="green" value={(c.progress / c.goal) * 100} />
                <p className="mt-1.5 flex justify-between text-xs text-muted-foreground"><span>{c.progress}/{c.goal}</span><span>{c.endsIn[ui]}</span></p>
              </button>
            ))}
          </div>
        )}
      </section>

      <PremiumDialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <PremiumDialogContent>
          {open && <>
            <PremiumDialogHeader icon={Trophy} closeLabel={tx("Close", "إغلاق")} title={open.title[ui]} description={open.description[ui]} />
            <PremiumDialogBody className="space-y-2 text-sm">
              <p><b>{tx("Reward", "المكافأة")}:</b> +{open.points} {tx("points", "نقطة")}</p>
              <p><b>{tx("Progress", "التقدم")}:</b> {open.progress}/{open.goal}</p>
              <Meter tone="green" value={(open.progress / open.goal) * 100} />
              <p className="text-muted-foreground">{open.endsIn[ui]}</p>
            </PremiumDialogBody>
            {(open.status === "available" || open.status === "active") && (
              <PremiumDialogFooter>
                <Button variant="outline" className="h-11 rounded-full px-6" onClick={() => setOpen(null)}>{tx("Close", "إغلاق")}</Button>
                {open.status === "available" && <Button className="h-11 rounded-full bg-deep-btn px-7 shadow-pill" onClick={() => join(open)}>{tx("Join challenge", "انضم للتحدي")}</Button>}
                {open.status === "active" && <Button className="h-11 rounded-full bg-deep-btn px-7 shadow-pill" onClick={() => step(open)}>{tx("Log one step (+1)", "سجّل خطوة (+1)")}</Button>}
              </PremiumDialogFooter>
            )}
          </>}
        </PremiumDialogContent>
      </PremiumDialog>

      <PremiumDialog open={!!celebrate} onOpenChange={(o) => !o && setCelebrate(null)}>
        <PremiumDialogContent className="max-w-[30rem] text-center">
          <div className="px-6 pb-2 pt-8">
            <div className="mx-auto grid h-20 w-20 animate-bounce place-items-center rounded-full bg-tone-amber-soft text-tone-amber"><PartyPopper className="h-10 w-10" /></div>
            <DialogPrimitive.Title className="mt-4 block text-2xl font-bold tracking-tight">{tx("Challenge complete!", "اكتمل التحدي!")}</DialogPrimitive.Title>
            <p className="mt-1 text-[0.9375rem] text-muted-foreground">{celebrate?.title[ui]} · +{celebrate?.points} {tx("points added", "نقطة أضيفت")}</p>
          </div>
          <div className="flex justify-center px-6 pb-8 pt-4">
            <Button className="h-11 rounded-full bg-deep-btn px-7 shadow-pill" onClick={() => setCelebrate(null)}>{tx("Keep going", "واصل")}</Button>
          </div>
        </PremiumDialogContent>
      </PremiumDialog>
    </ArtHero>
  );
}
