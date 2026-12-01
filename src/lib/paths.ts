import type { Localized } from "./i18n";

export const PATH_LEVELS = ["Beginner", "Intermediate", "Advanced"] as const;
export type PathLevel = (typeof PATH_LEVELS)[number];
export type PathStatus = "notStarted" | "inProgress" | "completed";
export type PathArt = "ai" | "web" | "security" | "data" | "cloud" | "mobile";
export type PathTone = "blue" | "violet" | "green" | "amber";

export type LearningPath = {
  id: string;
  title: Localized;
  description: Localized;
  level: PathLevel;
  weeks: number;
  modules: number;
  /** Suggested for this student (from courses and goals). */
  recommended: boolean;
  art: PathArt;
  tone: PathTone;
};

export const PATH_TABS = ["all", "inProgress", "recommended", "completed", "Beginner", "Intermediate", "Advanced"] as const;
export type PathTab = (typeof PATH_TABS)[number];

/** Student progress per path, in percent (0–100). Missing = not started. */
export type PathProgress = Record<string, number>;

export const samplePaths: LearningPath[] = [
  {
    id: "ai-ml",
    title: { en: "Artificial Intelligence / Machine Learning", ar: "الذكاء الاصطناعي / تعلّم الآلة" },
    description: { en: "Learn the fundamentals of AI and ML, from core concepts to real-world models.", ar: "تعلّم أساسيات الذكاء الاصطناعي وتعلّم الآلة، من المفاهيم الأساسية إلى النماذج الواقعية." },
    level: "Advanced",
    weeks: 12,
    modules: 8,
    recommended: true,
    art: "ai",
    tone: "blue",
  },
  {
    id: "web-dev",
    title: { en: "Web Development", ar: "تطوير الويب" },
    description: { en: "Build modern, responsive web applications from front-end to back-end.", ar: "ابنِ تطبيقات ويب حديثة ومتجاوبة من الواجهة الأمامية إلى الخلفية." },
    level: "Intermediate",
    weeks: 10,
    modules: 7,
    recommended: true,
    art: "web",
    tone: "violet",
  },
  {
    id: "cybersecurity",
    title: { en: "Cybersecurity", ar: "الأمن السيبراني" },
    description: { en: "Explore security principles, common threats, and hands-on defense techniques.", ar: "استكشف مبادئ الأمن والتهديدات الشائعة وتقنيات الدفاع العملية." },
    level: "Intermediate",
    weeks: 8,
    modules: 6,
    recommended: true,
    art: "security",
    tone: "green",
  },
  {
    id: "data-science",
    title: { en: "Data Science", ar: "علم البيانات" },
    description: { en: "Work with data, analyze patterns, and turn insights into real-world decisions.", ar: "تعامل مع البيانات وحلّل الأنماط وحوّل الرؤى إلى قرارات واقعية." },
    level: "Intermediate",
    weeks: 12,
    modules: 8,
    recommended: false,
    art: "data",
    tone: "amber",
  },
  {
    id: "cloud",
    title: { en: "Cloud Computing", ar: "الحوسبة السحابية" },
    description: { en: "Learn cloud fundamentals and deploy scalable applications on leading platforms.", ar: "تعلّم أساسيات السحابة وانشر تطبيقات قابلة للتوسّع على المنصات الرائدة." },
    level: "Beginner",
    weeks: 6,
    modules: 5,
    recommended: false,
    art: "cloud",
    tone: "blue",
  },
  {
    id: "mobile",
    title: { en: "Mobile App Development", ar: "تطوير تطبيقات الجوال" },
    description: { en: "Build cross-platform mobile apps with modern tools and best practices.", ar: "ابنِ تطبيقات جوال متعددة المنصات بأدوات حديثة وأفضل الممارسات." },
    level: "Beginner",
    weeks: 10,
    modules: 7,
    recommended: true,
    art: "mobile",
    tone: "violet",
  },
];

export const sampleProgress: PathProgress = { "ai-ml": 60, "web-dev": 35, "data-science": 100, cloud: 20 };

export function pathProgress(progress: PathProgress, id: string): number {
  return Math.min(100, Math.max(0, Math.round(progress[id] ?? 0)));
}

export function pathStatus(percent: number): PathStatus {
  if (percent >= 100) return "completed";
  if (percent <= 0) return "notStarted";
  return "inProgress";
}

/** Modules finished so far (whole modules only). */
export function modulesDone(path: LearningPath, percent: number): number {
  return Math.min(path.modules, Math.floor((percent * path.modules) / 100 + 1e-9));
}

/** Start / Continue finishes the next module and returns the new percent. */
export function advancePath(path: LearningPath, percent: number): number {
  if (percent >= 100) return 100;
  const done = Math.min(path.modules, modulesDone(path, percent) + 1);
  return done >= path.modules ? 100 : Math.round((done / path.modules) * 100);
}

export function inPathTab(path: LearningPath, percent: number, tab: PathTab): boolean {
  switch (tab) {
    case "inProgress":
      return pathStatus(percent) === "inProgress";
    case "completed":
      return pathStatus(percent) === "completed";
    case "recommended":
      return path.recommended && pathStatus(percent) !== "completed";
    case "Beginner":
    case "Intermediate":
    case "Advanced":
      return path.level === tab;
    default:
      return true;
  }
}

/** Every word of the search must appear in the title or description (English or Arabic). */
export function queryPaths(paths: LearningPath[], progress: PathProgress, tab: PathTab, search: string): LearningPath[] {
  const words = search.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
  return paths.filter((p) => {
    if (!inPathTab(p, pathProgress(progress, p.id), tab)) return false;
    const hay = [p.title.en, p.title.ar, p.description.en, p.description.ar].join(" ").toLocaleLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
