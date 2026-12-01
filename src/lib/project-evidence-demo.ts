import type { Project } from "./projects";
import type { Evidence, Milestone, ProjectEvidence, ReviewFeedback } from "./project-evidence";

/**
 * Sample fixtures + the simulated reviewer for the Projects detail dialog.
 * Everything is derived from the project already shown on the card — nothing is stored or sent.
 * Replace `evidenceFor` / `simulateReview` with real data access when the platform is connected.
 */
const m = (id: string, en: string, ar: string, done: boolean): Milestone => ({ id, title: { en, ar }, done });

const templates: Record<"web" | "data" | "default", [string, string][]> = {
  web: [["Requirements & wireframes", "المتطلبات والنماذج الأولية"], ["Core features", "الميزات الأساسية"], ["Testing & accessibility", "الاختبار وإمكانية الوصول"], ["Deploy & document", "النشر والتوثيق"]],
  data: [["Collect & clean data", "جمع البيانات وتنظيفها"], ["Analysis / model", "التحليل / النموذج"], ["Evaluate results", "تقييم النتائج"], ["Write up findings", "كتابة النتائج"]],
  default: [["Plan the scope", "تخطيط النطاق"], ["Build a first version", "بناء نسخة أولى"], ["Review & improve", "المراجعة والتحسين"], ["Final delivery", "التسليم النهائي"]],
};

const evidenceByProject: Record<string, Evidence[]> = {
  "p-attendance": [{ id: "e1", kind: "repo", title: "Source code", ref: "github.com/ghada-ahmed/attendance" }, { id: "e2", kind: "screenshot", title: "Dashboard screenshot", ref: "attendance-dashboard.png" }],
  "p-recommender": [{ id: "e1", kind: "report", title: "Evaluation report", ref: "recommender-report.pdf" }],
};

const reviewedStates: Record<string, ProjectEvidence["review"]> = { "p-sales": "changes" };

const feedbackFor = (review: ProjectEvidence["review"]): ReviewFeedback | undefined =>
  review === "approved"
    ? { by: { en: "Dr. Sara Al-Qahtani", ar: "د. سارة القحطاني" }, note: { en: "Clear structure and solid testing. Ready for your portfolio.", ar: "بنية واضحة واختبار متين. جاهز لملف أعمالك." } }
    : review === "changes"
      ? { by: { en: "Dr. Omar Haddad", ar: "د. عمر حداد" }, note: { en: "Please finish the remaining milestones and add one more piece of evidence, then resubmit.", ar: "أكمل المراحل المتبقية وأضف دليلاً آخر ثم أعد التسليم." } }
      : undefined;

/** Builds the sample milestone/evidence/review set for a project; progress decides how many milestones are done. */
export function evidenceFor(p: Project): ProjectEvidence {
  const kind = p.category === "Data" || p.category === "AI/ML" ? "data" : p.category === "Web" ? "web" : "default";
  const doneCount = p.status === "Completed" ? 4 : Math.floor((p.progress / 100) * 4);
  const milestones = templates[kind].map(([en, ar], i) => m(`${p.id}-m${i + 1}`, en, ar, i < doneCount));
  const review = reviewedStates[p.id] ?? (p.status === "Completed" ? "approved" : "draft");
  const feedback = feedbackFor(review);
  return { milestones, evidence: evidenceByProject[p.id] ?? [], review, ...(feedback ? { feedback } : {}) };
}

/** Simulated reviewer: resolves after a short pause with deterministic feedback (no network, no AI). */
export function simulateReview(outcome: "approved" | "changes", delayMs = 1400): Promise<{ review: "approved" | "changes"; feedback: ReviewFeedback }> {
  return new Promise((resolve) => setTimeout(() => resolve({ review: outcome, feedback: feedbackFor(outcome)! }), delayMs));
}
