"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "@/lib/router";
import { ArrowLeft, Bot, HeartHandshake, History, MessageCircle, Phone, RotateCcw, Send, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Panel, ToneIcon, useTx } from "@/components/student/kit";
import { ArtHero } from "@/components/layout/ArtHero";
import { AssistantArt } from "@/components/illustrations/PageArt";
import { useI18n } from "@/lib/i18n";
import { assistantTopic, type AssistantTopic } from "@/lib/student-logic";
import { cn } from "@/lib/utils";


const replies: Record<AssistantTopic, { en: string; ar: string; steps?: { en: string; ar: string }[] }> = {
  crisis: { en: "I'm really glad you told me. You deserve support from a real person right now. Please call 937 or 911, or contact your university counselling centre. You don't have to go through this alone.", ar: "أنا ممتن جداً لأنك أخبرتني. تستحق دعماً من شخص حقيقي الآن. اتصل بـ 937 أو 911، أو تواصل مع مركز الإرشاد في جامعتك. لست وحدك." },
  stress: { en: "Exams can feel heavy. Let's try a quick reset together:", ar: "الاختبارات قد تكون مرهقة. لنجرب إعادة ضبط سريعة معاً:", steps: [{ en: "Breathe in for 4 seconds", ar: "خذ شهيقاً لمدة 4 ثوانٍ" }, { en: "Hold for 4, breathe out for 6", ar: "احبس 4، ثم ازفر لمدة 6" }, { en: "Write the one next small task you can do", ar: "اكتب مهمة صغيرة واحدة يمكنك فعلها الآن" }] },
  sleep: { en: "Rest matters as much as study. Tonight you could try:", ar: "الراحة مهمة مثل المذاكرة. الليلة يمكنك تجربة:", steps: [{ en: "Put screens away 30 minutes before bed", ar: "ابعد الشاشات قبل النوم بنصف ساعة" }, { en: "Keep the same wake-up time", ar: "حافظ على موعد استيقاظ ثابت" }, { en: "Note tomorrow's worries on paper", ar: "دوّن هموم الغد على ورقة" }] },
  focus: { en: "Focus comes and goes — that's normal. Try this:", ar: "التركيز يأتي ويذهب — هذا طبيعي. جرّب:", steps: [{ en: "Pick one task only", ar: "اختر مهمة واحدة فقط" }, { en: "Set a 25-minute timer, phone in another room", ar: "اضبط مؤقتاً 25 دقيقة والهاتف في غرفة أخرى" }, { en: "Take a 5-minute break after", ar: "خذ استراحة 5 دقائق بعدها" }] },
  lonely: { en: "Feeling alone is hard, and many students feel it. A study group or student club might be a gentle first step. Would you like to message one classmate today?", ar: "الشعور بالوحدة صعب، والكثير من الطلاب يشعرون به. مجموعة مذاكرة أو نادٍ طلابي قد يكون خطوة أولى لطيفة. هل تود مراسلة زميل واحد اليوم؟" },
  general: { en: "Thanks for sharing. Tell me a bit more — is it about studies, sleep, stress or something else?", ar: "شكراً لمشاركتك. أخبرني أكثر — هل الأمر يتعلق بالدراسة أو النوم أو التوتر أو شيء آخر؟" },
};

const history: { en: string; ar: string; when: { en: string; ar: string } }[] = [
  { en: "Feeling stressed about exams", ar: "التوتر من الاختبارات", when: { en: "Yesterday", ar: "أمس" } },
  { en: "Trouble sleeping", ar: "صعوبة في النوم", when: { en: "Mon", ar: "الاثنين" } },
  { en: "Staying focused", ar: "الحفاظ على التركيز", when: { en: "Last week", ar: "الأسبوع الماضي" } },
];

type Msg = { from: "me" | "bot"; topic?: AssistantTopic; text: string };

export function AssistantPage() {
  const { tx, ui } = useTx();
  const { t } = useI18n();
  const [msgs, setMsgs] = useState<Msg[]>([{ from: "bot", topic: "general", text: tx("Hi, I'm here to listen. How are you feeling?", "مرحباً، أنا هنا لأستمع. كيف تشعر؟") }]);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  const starters = [tx("I'm stressed about exams", "أنا متوتر من الاختبارات"), tx("I can't sleep well", "لا أستطيع النوم جيداً"), tx("I can't focus", "لا أستطيع التركيز"), tx("I feel lonely", "أشعر بالوحدة")];
  const send = (text: string) => {
    if (!text.trim() || typing) return;
    const topic = assistantTopic(text);
    setMsgs((m) => [...m, { from: "me", text: text.trim() }]);
    setDraft("");
    // Simulated "assistant is typing" pause before the pre-written reply (urgent topics answer faster).
    setTyping(true);
    timer.current = setTimeout(() => { setMsgs((m) => [...m, { from: "bot", topic, text: replies[topic][ui] }]); setTyping(false); }, topic === "crisis" ? 300 : 900);
  };
  const reset = () => {
    if (timer.current) clearTimeout(timer.current);
    setTyping(false);
    setDraft("");
    setMsgs([{ from: "bot", topic: "general", text: "" }]);
  };
  return (
    <ArtHero icon={Bot} eyebrow={t("hero.assistant.eyebrow")} title={tx("Wellbeing assistant", "مساعد العافية")} subtitle={tx("A supportive practice chat with pre-written replies.", "محادثة داعمة تدريبية بردود مكتوبة مسبقاً.")} artwork={<AssistantArt />}
      actions={<div className="flex flex-wrap gap-2"><Button variant="outline" className="rounded-full" onClick={reset}><RotateCcw className="h-4 w-4" />{tx("New conversation", "محادثة جديدة")}</Button><Button asChild variant="outline" className="rounded-full"><Link to="/wellbeing"><ArrowLeft className="h-4 w-4 rtl:-scale-x-100" />{tx("Back to Wellbeing", "العودة للعافية")}</Link></Button></div>}>
      <p className="flex items-start gap-2 rounded-2xl bg-info-soft px-4 py-2.5 text-sm text-info"><ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />{tx("Privacy: nothing you type is saved or sent anywhere. This is not a therapist — for urgent help call 937 or 911.", "الخصوصية: لا يُحفظ أو يُرسل أي شيء تكتبه. هذا ليس معالجاً — للمساعدة العاجلة اتصل بـ 937 أو 911.")}</p>
      <Panel className="flex flex-col">
        <div className="flex max-h-[28rem] min-h-72 flex-col gap-3 overflow-y-auto" aria-live="polite">
          {msgs.map((m, i) => (
            <div key={i} className={cn("flex max-w-[85%] gap-2", m.from === "me" ? "self-end" : "self-start")}>
              {m.from === "bot" && <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-soft text-primary"><Bot className="h-4 w-4" /></span>}
              <div className={cn("rounded-2xl px-4 py-2.5 text-sm", m.from === "me" ? "bg-primary text-primary-foreground" : m.topic === "crisis" ? "border border-destructive/40 bg-card" : "bg-muted")}>
                <p>{i === 0 ? tx("Hi, I'm here to listen. How are you feeling?", "مرحباً، أنا هنا لأستمع. كيف تشعر؟") : m.text}</p>
                {m.topic && replies[m.topic].steps && <ol className="mt-2 list-decimal space-y-1 ps-5">{replies[m.topic].steps!.map((s) => <li key={s.en}>{s[ui]}</li>)}</ol>}
                {m.topic === "crisis" && <Button asChild size="sm" variant="destructive" className="mt-2 rounded-full"><a href="tel:937"><Phone className="h-4 w-4" />937</a></Button>}
              </div>
            </div>
          ))}
          {typing && <div className="flex max-w-[85%] gap-2 self-start" role="status" aria-label={tx("Assistant is typing", "المساعد يكتب")}><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary-soft text-primary"><Bot className="h-4 w-4" /></span><div className="flex items-center gap-1 rounded-2xl bg-muted px-4 py-3">{[0, 150, 300].map((d) => <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" style={{ animationDelay: `${d}ms` }} />)}</div></div>}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">{starters.map((s) => <button key={s} type="button" disabled={typing} onClick={() => send(s)} className="rounded-full border border-border bg-card px-3 py-1.5 text-sm font-semibold hover:border-primary-glow">{s}</button>)}</div>
        <form className="mt-3 flex gap-2" onSubmit={(e) => { e.preventDefault(); send(draft); }}>
          <input value={draft} onChange={(e) => setDraft(e.target.value)} aria-label={tx("Message", "رسالة")} placeholder={tx("Type how you feel…", "اكتب ما تشعر به…")} className="h-11 min-w-0 flex-1 rounded-full border border-border bg-card px-4 text-sm focus:border-primary-glow focus:outline-none" />
          <Button type="submit" size="icon" className="h-11 w-11 rounded-full" disabled={!draft.trim() || typing} aria-label={tx("Send", "إرسال")}><Send className="h-4 w-4 rtl:-scale-x-100" /></Button>
        </form>
      </Panel>
      <div className="grid gap-4 md:grid-cols-2">
        <Panel className="flex flex-col gap-3 border-primary-glow">
          <div className="flex items-center gap-3"><ToneIcon icon={HeartHandshake} tone="pink" /><p className="font-bold">{tx("Talk to a real person", "تحدث مع شخص حقيقي")}</p></div>
          <p className="text-sm text-muted-foreground">{tx("This assistant is a practice chat, not a counsellor. Your university counselling centre is free and confidential. In an emergency call 937 or 911.", "هذا المساعد محادثة تدريبية وليس مرشداً نفسياً. مركز الإرشاد في جامعتك مجاني وسري. في الطوارئ اتصل بـ 937 أو 911.")}</p>
          <div className="flex flex-wrap gap-2">
            <Button asChild className="rounded-full"><a href="tel:937"><Phone className="h-4 w-4" />937</a></Button>
            <Button asChild variant="outline" className="rounded-full"><Link to="/wellbeing">{tx("Wellbeing page", "صفحة العافية")}</Link></Button>
          </div>
        </Panel>
        <Panel>
          <div className="flex items-center gap-3"><ToneIcon icon={History} tone="violet" /><p className="font-bold">{tx("Conversation history", "سجل المحادثات")}</p></div>
          <ul className="mt-3 space-y-2">
            {history.map((h) => (
              <li key={h.en} className="flex items-center gap-3 rounded-xl bg-muted/50 p-2.5 text-sm">
                <MessageCircle className="h-4 w-4 shrink-0 text-muted-foreground" />
                <span className="min-w-0 flex-1 truncate font-semibold">{h[ui]}</span>
                <span className="shrink-0 text-xs text-muted-foreground">{h.when[ui]}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-muted-foreground">{tx("Visual sample only — conversations are not saved.", "نموذج بصري فقط — لا تُحفظ المحادثات.")}</p>
        </Panel>
      </div>
    </ArtHero>
  );
}
