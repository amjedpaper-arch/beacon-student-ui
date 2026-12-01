import type { Localized } from "./i18n";
import type { LearningPath } from "./paths";

/**
 * Roadmap content for each learning path: stages with their modules, a milestone at the end of every stage,
 * and the skills and resources the stage links to. Sample content for the prototype (UI components receive it as props).
 * Skill ids match `skills` in student-demo.ts and resource ids match `resources` there.
 */
export type RoadmapModule = { title: Localized; hours: number };
export type RoadmapStage = { id: string; title: Localized; milestone: Localized; modules: RoadmapModule[]; skills: string[]; resources: string[] };
export type Roadmap = { pathId: string; stages: RoadmapStage[] };

const l = (en: string, ar: string): Localized => ({ en, ar });
const m = (en: string, ar: string, hours: number): RoadmapModule => ({ title: l(en, ar), hours });

export const roadmaps: Roadmap[] = [
  { pathId: "ai-ml", stages: [
    { id: "foundations", title: l("Foundations", "الأساسيات"), milestone: l("Clean and explore a real dataset", "تنظيف واستكشاف مجموعة بيانات حقيقية"), skills: ["python", "data"], resources: [],
      modules: [m("Python for data work", "بايثون للعمل مع البيانات", 8), m("Linear algebra and probability", "الجبر الخطي والاحتمالات", 10), m("Data wrangling with pandas", "معالجة البيانات باستخدام pandas", 8)] },
    { id: "core", title: l("Core machine learning", "تعلّم الآلة الأساسي"), milestone: l("Train and evaluate a classifier", "تدريب مصنّف وتقييمه"), skills: ["ml"], resources: ["res1"],
      modules: [m("Supervised learning", "التعلّم الموجّه", 12), m("Model evaluation and tuning", "تقييم النماذج وضبطها", 8), m("Neural networks", "الشبكات العصبية", 12)] },
    { id: "applied", title: l("Applied project", "المشروع التطبيقي"), milestone: l("Ship a model behind a simple app", "نشر نموذج خلف تطبيق بسيط"), skills: ["ml", "data"], resources: [],
      modules: [m("Deep learning in practice", "التعلّم العميق عملياً", 12), m("Capstone: ship a model", "المشروع الختامي: نشر نموذج", 16)] },
  ] },
  { pathId: "web-dev", stages: [
    { id: "foundations", title: l("Foundations", "الأساسيات"), milestone: l("Publish a responsive static page", "نشر صفحة ثابتة متجاوبة"), skills: [], resources: [],
      modules: [m("HTML and CSS essentials", "أساسيات HTML وCSS", 8), m("JavaScript and TypeScript", "جافاسكربت وتايب سكربت", 12)] },
    { id: "frontend", title: l("Front-end", "الواجهة الأمامية"), milestone: l("Build an interactive React app", "بناء تطبيق React تفاعلي"), skills: ["react"], resources: ["res4"],
      modules: [m("React fundamentals", "أساسيات React", 10), m("State and data fetching", "الحالة وجلب البيانات", 8), m("Accessibility and responsive design", "إمكانية الوصول والتصميم المتجاوب", 6)] },
    { id: "fullstack", title: l("Back-end and launch", "الخلفية والإطلاق"), milestone: l("Deploy a full-stack app", "نشر تطبيق متكامل"), skills: ["sql", "arch"], resources: ["res6"],
      modules: [m("APIs and databases", "الواجهات وقواعد البيانات", 12), m("Deploy a full-stack app", "نشر تطبيق متكامل", 10)] },
  ] },
  { pathId: "cybersecurity", stages: [
    { id: "foundations", title: l("Foundations", "الأساسيات"), milestone: l("Explain the CIA triad with examples", "شرح ثلاثية الأمان بأمثلة"), skills: ["arch"], resources: [],
      modules: [m("Security principles", "مبادئ الأمن", 6), m("Networking basics", "أساسيات الشبكات", 8)] },
    { id: "defense", title: l("Threats and defence", "التهديدات والدفاع"), milestone: l("Fix three common vulnerabilities", "إصلاح ثلاث ثغرات شائعة"), skills: ["python"], resources: [],
      modules: [m("Threats and vulnerabilities", "التهديدات والثغرات", 8), m("Secure coding", "البرمجة الآمنة", 8)] },
    { id: "practice", title: l("Hands-on practice", "التطبيق العملي"), milestone: l("Complete an incident-response drill", "إكمال تمرين الاستجابة للحوادث"), skills: [], resources: [],
      modules: [m("Hands-on labs", "مختبرات عملية", 10), m("Incident-response drill", "تمرين الاستجابة للحوادث", 6)] },
  ] },
  { pathId: "data-science", stages: [
    { id: "foundations", title: l("Foundations", "الأساسيات"), milestone: l("Prepare an analysis-ready dataset", "تجهيز مجموعة بيانات جاهزة للتحليل"), skills: ["sql", "data"], resources: ["res2"],
      modules: [m("Statistics essentials", "أساسيات الإحصاء", 10), m("SQL for analysts", "SQL للمحللين", 8), m("Data cleaning", "تنظيف البيانات", 6)] },
    { id: "analysis", title: l("Analysis", "التحليل"), milestone: l("Present findings with three charts", "عرض النتائج بثلاثة رسوم"), skills: ["data", "python"], resources: [],
      modules: [m("Exploration and visualisation", "الاستكشاف والتمثيل البصري", 8), m("Hypothesis testing", "اختبار الفرضيات", 8), m("Predictive modelling intro", "مدخل إلى النمذجة التنبؤية", 10)] },
    { id: "story", title: l("Storytelling", "رواية البيانات"), milestone: l("Publish a case study", "نشر دراسة حالة"), skills: ["data"], resources: [],
      modules: [m("Dashboards", "لوحات المعلومات", 8), m("Final case study", "دراسة الحالة الختامية", 14)] },
  ] },
  { pathId: "cloud", stages: [
    { id: "foundations", title: l("Cloud foundations", "أساسيات السحابة"), milestone: l("Launch a virtual machine and open a port", "تشغيل جهاز افتراضي وفتح منفذ"), skills: ["cloud"], resources: ["res5"],
      modules: [m("Virtualization and networking", "المحاكاة الافتراضية والشبكات", 6), m("Core cloud services", "خدمات السحابة الأساسية", 8)] },
    { id: "deploy", title: l("Deploy and scale", "النشر والتوسّع"), milestone: l("Deploy a containerised app with a pipeline", "نشر تطبيق في حاويات عبر مسار آلي"), skills: ["cloud", "arch"], resources: [],
      modules: [m("Containers", "الحاويات", 8), m("CI/CD pipelines", "مسارات CI/CD", 8), m("Scaling and monitoring", "التوسّع والمراقبة", 8)] },
  ] },
  { pathId: "mobile", stages: [
    { id: "foundations", title: l("Foundations", "الأساسيات"), milestone: l("Run a hello-world app on a device", "تشغيل تطبيق تجريبي على جهاز"), skills: [], resources: [],
      modules: [m("Mobile app basics", "أساسيات تطبيقات الجوال", 6), m("TypeScript for apps", "تايب سكربت للتطبيقات", 8)] },
    { id: "ui", title: l("Interface and navigation", "الواجهة والتنقل"), milestone: l("Ship a three-screen prototype", "تسليم نموذج من ثلاث شاشات"), skills: ["react"], resources: ["res4"],
      modules: [m("Components and layout", "المكونات والتخطيط", 8), m("Navigation", "التنقل", 6), m("Forms and input", "النماذج والإدخال", 6)] },
    { id: "release", title: l("Data and release", "البيانات والإصدار"), milestone: l("Prepare a store-ready build", "تجهيز نسخة جاهزة للمتجر"), skills: [], resources: [],
      modules: [m("Local storage and APIs", "التخزين المحلي والواجهات", 8), m("Testing and release", "الاختبار والإصدار", 8)] },
  ] },
];

export const roadmapFor = (pathId: string): Roadmap | undefined => roadmaps.find((r) => r.pathId === pathId);

export const roadmapModuleCount = (r: Roadmap): number => r.stages.reduce((n, s) => n + s.modules.length, 0);
export const roadmapHours = (r: Roadmap): number => r.stages.reduce((n, s) => n + s.modules.reduce((h, x) => h + x.hours, 0), 0);

/** Does the roadmap describe exactly the number of modules the path card promises? */
export const roadmapMatchesPath = (r: Roadmap, p: Pick<LearningPath, "id" | "modules">): boolean => r.pathId === p.id && roadmapModuleCount(r) === p.modules;

export type StageStatus = "done" | "current" | "upcoming";
export type StageView = { stage: RoadmapStage; /** index of the stage's first module in the whole path */ from: number; done: number; total: number; status: StageStatus; milestoneReached: boolean };

/** Stages with their progress, given how many whole modules of the path are finished. */
export function stageViews(r: Roadmap, modulesDone: number): StageView[] {
  let from = 0;
  return r.stages.map((stage) => {
    const total = stage.modules.length;
    const done = Math.max(0, Math.min(total, modulesDone - from));
    const status: StageStatus = done >= total ? "done" : modulesDone >= from ? "current" : "upcoming";
    const view: StageView = { stage, from, done, total, status, milestoneReached: done >= total };
    from += total;
    return view;
  });
}

/** Hours still to study, from the first unfinished module on. */
export function hoursLeft(r: Roadmap, modulesDone: number): number {
  return r.stages.flatMap((s) => s.modules).slice(modulesDone).reduce((n, x) => n + x.hours, 0);
}
