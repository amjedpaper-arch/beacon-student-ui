"use client";

import { ArrowRight, CalendarPlus, FileText, Flame, HeartPulse, Map, NotebookPen, Plus, Sparkles, Star } from "lucide-react";
import { Link } from "@/lib/router";
import { Panel, ToneIcon, useTx, type Tone } from "@/components/student/kit";
import { useChallenges } from "@/components/student/useStudentState";
import { gamify, recommendations } from "@/lib/student-demo";
import type { ComponentType } from "react";

type Action = { id: string; icon: ComponentType<{ className?: string }>; tone: Tone; en: string; ar: string; to: string; search?: Record<string, string> };
const ACTIONS: Action[] = [
  { id: "task", icon: Plus, tone: "violet", en: "Add a task", ar: "أضف مهمة", to: "/academic-tasks", search: { action: "new" } },
  { id: "plan", icon: CalendarPlus, tone: "blue", en: "Plan a study session", ar: "خطّط جلسة مذاكرة", to: "/planner" },
  { id: "note", icon: NotebookPen, tone: "green", en: "Write a note", ar: "اكتب ملاحظة", to: "/private-notes", search: { action: "new" } },
  { id: "mood", icon: HeartPulse, tone: "pink", en: "Check in on your mood", ar: "سجّل حالتك", to: "/wellbeing" },
  { id: "path", icon: Map, tone: "amber", en: "Continue a learning path", ar: "تابع مسار تعلّم", to: "/learning-paths" },
  { id: "cv", icon: FileText, tone: "violet", en: "Update your CV", ar: "حدّث سيرتك", to: "/cv-builder" },
];

/** Dashboard shortcuts plus a small "for you" strip (streak, points, top recommendations). Everything links to existing pages. */
export function QuickActions() {
  const { tx, ui } = useTx();
  const { points } = useChallenges();
  const top = recommendations.slice(0, 2);
  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.47fr_1fr]">
      <Panel>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{tx("Quick actions", "إجراءات سريعة")}</h2>
        <p className="text-muted-foreground">{tx("Jump straight into what you do most.", "انتقل مباشرة إلى ما تفعله كثيراً.")}</p>
        <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {ACTIONS.map((a) => (
            <li key={a.id}>
              <Link to={a.to} {...(a.search ? { search: a.search } : {})} className="flex items-center gap-3 rounded-2xl border border-border bg-card p-3 transition hover:-translate-y-0.5 hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                <ToneIcon icon={a.icon} tone={a.tone} />
                <span className="min-w-0 flex-1 font-semibold">{ui === "ar" ? a.ar : a.en}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground rtl:-scale-x-100" />
              </Link>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">{tx("For you", "لك")}</h2>
        <div className="mt-3 flex flex-wrap gap-2 text-sm font-semibold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-tone-pink-soft px-3 py-1 text-tone-pink"><Flame className="h-4 w-4" />{tx(`${gamify.streak}-day streak`, `سلسلة ${gamify.streak} أيام`)}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-tone-violet-soft px-3 py-1 text-tone-violet"><Star className="h-4 w-4" />{points} {tx("points", "نقطة")}</span>
        </div>
        <ul className="mt-3 divide-y divide-border">
          {top.map((r) => (
            <li key={r.id}>
              <Link to={r.link} className="flex items-start gap-3 py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40">
                <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span className="min-w-0 flex-1"><span className="block font-semibold">{r.title[ui]}</span><span className="line-clamp-2 text-sm text-muted-foreground">{r.reason[ui]}</span></span>
                <span className="text-xs font-bold text-primary">{r.match}%</span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/recommendations" className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:underline">{tx("See all recommendations", "عرض كل التوصيات")}<ArrowRight className="h-4 w-4 rtl:-scale-x-100" /></Link>
      </Panel>
    </div>
  );
}
