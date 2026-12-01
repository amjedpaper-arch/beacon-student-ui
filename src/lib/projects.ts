export const PROJECT_CATEGORIES = ["Web", "Data", "Mobile", "AI/ML", "Cloud", "Design"] as const;
export const PROJECT_KINDS = ["course", "personal", "team"] as const;
export const PROJECT_STATUSES = ["Planning", "In progress", "Completed"] as const;

export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];
export type ProjectKind = (typeof PROJECT_KINDS)[number];
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];
export type ProjectArt = "attendance" | "chart" | "health" | "ai" | "cloud" | "learning" | "shop" | "chat" | "map" | "game" | "code";

export type Project = {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  kind: ProjectKind;
  /** Technologies / skills used, e.g. "React", "Python" */
  tech: string[];
  members: number;
  status: ProjectStatus;
  progress: number;
  /** ISO date the project was started or last updated */
  date: string;
  course: string | null;
  featured: boolean;
  portfolioReady: boolean;
  art: ProjectArt;
};

export const PROJECT_TABS = ["all", "mine", "team", "course", "portfolio"] as const;
export type ProjectTab = (typeof PROJECT_TABS)[number];
export const PROJECT_SORTS = ["newest", "oldest", "progress", "title"] as const;
export type ProjectSort = (typeof PROJECT_SORTS)[number];

export type ProjectQuery = {
  tab: ProjectTab;
  search: string;
  status: ProjectStatus | "all";
  category: ProjectCategory | "all";
  course: string | "all";
  skill: string | "all";
  sort: ProjectSort;
};

export const defaultProjectQuery: ProjectQuery = {
  tab: "all",
  search: "",
  status: "all",
  category: "all",
  course: "all",
  skill: "all",
  sort: "newest",
};

export const PROJECT_TITLE_MAX = 80;
export const PROJECT_DESCRIPTION_MAX = 300;
export const PROJECT_MEMBERS_MAX = 20;

/** Which tab a project belongs to. "My Projects" are the ones the student works on alone. */
export function inTab(p: Project, tab: ProjectTab): boolean {
  switch (tab) {
    case "mine":
      return p.kind === "personal";
    case "team":
      return p.kind === "team";
    case "course":
      return p.kind === "course";
    case "portfolio":
      return p.portfolioReady;
    default:
      return true;
  }
}

export type ProjectStats = { all: number; inProgress: number; completed: number; featured: number; team: number };

export function projectStats(projects: Project[]): ProjectStats {
  return {
    all: projects.length,
    inProgress: projects.filter((p) => p.status === "In progress").length,
    completed: projects.filter((p) => p.status === "Completed").length,
    featured: projects.filter((p) => p.featured).length,
    team: projects.filter((p) => p.kind === "team").length,
  };
}

/** Search matches title, description, category and technologies in either language. */
export function queryProjects(projects: Project[], q: ProjectQuery, locale: "en" | "ar" = "en"): Project[] {
  const needle = q.search.trim().toLowerCase();
  const out = projects.filter((p) => {
    if (!inTab(p, q.tab)) return false;
    if (q.status !== "all" && p.status !== q.status) return false;
    if (q.category !== "all" && p.category !== q.category) return false;
    if (q.course !== "all" && p.course !== q.course) return false;
    if (q.skill !== "all" && !p.tech.includes(q.skill)) return false;
    if (!needle) return true;
    const text = projectText(p, locale);
    const hay = [p.title, p.description, text.title, text.description, p.category, ...p.tech].join(" ").toLowerCase();
    return hay.includes(needle);
  });
  const byDate = (a: Project, b: Project) => new Date(b.date).getTime() - new Date(a.date).getTime();
  switch (q.sort) {
    case "oldest":
      return out.sort((a, b) => -byDate(a, b));
    case "progress":
      return out.sort((a, b) => b.progress - a.progress || byDate(a, b));
    case "title":
      return out.sort((a, b) => projectText(a, locale).title.localeCompare(projectText(b, locale).title, locale));
    default:
      return out.sort(byDate);
  }
}

/** Every technology used across projects, A–Z, for the Skill filter. */
export function allSkills(projects: Project[]): string[] {
  return [...new Set(projects.flatMap((p) => p.tech))].sort((a, b) => a.localeCompare(b));
}

/** Keeps status and progress consistent: Completed means 100%, 100% means Completed. Personal = 1 member. */
export function normalizeProject(p: Project): Project {
  const progress = Math.min(100, Math.max(0, Math.round(p.progress)));
  const members = p.kind === "personal" ? 1 : Math.min(PROJECT_MEMBERS_MAX, Math.max(1, Math.round(p.members)));
  const tech = [...new Set(p.tech.map((x) => x.trim()).filter(Boolean))];
  if (p.status === "Completed") return { ...p, progress: 100, members, tech };
  if (progress === 100) return { ...p, progress, members, tech, status: "Completed" };
  return { ...p, progress, members, tech };
}

/** Turns "React, Node.js ,  " into ["React", "Node.js"]. */
export function parseTech(input: string): string[] {
  return [...new Set(input.split(/[,،]/).map((x) => x.trim()).filter(Boolean))];
}

export const sampleProjects: Project[] = [
  { id: "p-attendance", title: "Smart Attendance System", description: "A web application to manage student attendance and generate reports.", category: "Web", kind: "course", tech: ["Laravel", "MySQL"], members: 4, status: "In progress", progress: 70, date: "2026-11-05", course: "CS340 Database Systems", featured: true, portfolioReady: false, art: "attendance" },
  { id: "p-sales", title: "Sales Data Analysis", description: "Analyze sales data, discover trends, and build an interactive dashboard.", category: "Data", kind: "personal", tech: ["Python", "Power BI"], members: 1, status: "Completed", progress: 100, date: "2026-10-28", course: null, featured: true, portfolioReady: true, art: "chart" },
  { id: "p-health", title: "Health Tracker App", description: "A mobile app to track daily health activities and provide simple statistics.", category: "Mobile", kind: "team", tech: ["Flutter", "Firebase"], members: 3, status: "In progress", progress: 45, date: "2026-10-20", course: null, featured: false, portfolioReady: false, art: "health" },
  { id: "p-summarizer", title: "AI Text Summarizer", description: "A simple NLP project to summarize long texts using machine learning.", category: "AI/ML", kind: "personal", tech: ["Python", "Transformers"], members: 1, status: "In progress", progress: 60, date: "2026-10-15", course: null, featured: false, portfolioReady: false, art: "ai" },
  { id: "p-cloud", title: "Cloud File Storage", description: "A secure cloud storage system with file upload, sharing, and access control.", category: "Web", kind: "team", tech: ["Node.js", "AWS"], members: 4, status: "Completed", progress: 100, date: "2026-10-10", course: null, featured: false, portfolioReady: true, art: "cloud" },
  { id: "p-elearning", title: "E-Learning Platform", description: "A mini e-learning platform with courses, quizzes, and progress tracking.", category: "Web", kind: "course", tech: ["React", "Supabase"], members: 2, status: "In progress", progress: 80, date: "2026-09-30", course: "CS490 Senior Capstone Design", featured: false, portfolioReady: false, art: "learning" },
  { id: "p-shop", title: "Campus Marketplace", description: "A place for students to buy, sell, and swap used books and supplies.", category: "Web", kind: "team", tech: ["React", "Node.js", "MySQL"], members: 5, status: "In progress", progress: 35, date: "2026-09-22", course: null, featured: false, portfolioReady: false, art: "shop" },
  { id: "p-chat", title: "Study Group Chat", description: "Real-time chat rooms for study groups with file sharing and reminders.", category: "Mobile", kind: "team", tech: ["Flutter", "Firebase"], members: 3, status: "Completed", progress: 100, date: "2026-09-12", course: null, featured: false, portfolioReady: false, art: "chat" },
  { id: "p-recommender", title: "Course Recommender", description: "Suggests elective courses based on grades, interests, and career goals.", category: "AI/ML", kind: "course", tech: ["Python", "scikit-learn"], members: 2, status: "Planning", progress: 10, date: "2026-09-05", course: "CS450 Machine Learning", featured: false, portfolioReady: false, art: "code" },
  { id: "p-map", title: "Campus Navigator", description: "An interactive campus map that finds rooms, offices, and the shortest route.", category: "Mobile", kind: "team", tech: ["React Native", "Mapbox"], members: 4, status: "Planning", progress: 5, date: "2026-08-28", course: null, featured: false, portfolioReady: false, art: "map" },
  { id: "p-portfolio", title: "Personal Portfolio Site", description: "A responsive website that showcases my projects, skills, and CV.", category: "Design", kind: "personal", tech: ["React", "Tailwind CSS"], members: 1, status: "Completed", progress: 100, date: "2026-08-15", course: null, featured: false, portfolioReady: true, art: "code" },
  { id: "p-game", title: "Algorithm Visualizer", description: "Animated visualizations of sorting and graph algorithms for revision.", category: "Web", kind: "team", tech: ["TypeScript", "D3.js"], members: 3, status: "Planning", progress: 15, date: "2026-08-02", course: null, featured: false, portfolioReady: false, art: "game" },
];

/** Arabic text for the sample projects, used until the student edits the English original. */
const SAMPLE_TEXT_AR: Record<string, { en: string; title: string; description: string }> = {
  "p-attendance": { en: "Smart Attendance System", title: "نظام الحضور الذكي", description: "تطبيق ويب لإدارة حضور الطلاب وإنشاء التقارير." },
  "p-sales": { en: "Sales Data Analysis", title: "تحليل بيانات المبيعات", description: "تحليل بيانات المبيعات واكتشاف الاتجاهات وبناء لوحة معلومات تفاعلية." },
  "p-health": { en: "Health Tracker App", title: "تطبيق متابعة الصحة", description: "تطبيق جوال لمتابعة الأنشطة الصحية اليومية وعرض إحصاءات بسيطة." },
  "p-summarizer": { en: "AI Text Summarizer", title: "ملخّص النصوص بالذكاء الاصطناعي", description: "مشروع بسيط في معالجة اللغة لتلخيص النصوص الطويلة باستخدام تعلّم الآلة." },
  "p-cloud": { en: "Cloud File Storage", title: "تخزين الملفات السحابي", description: "نظام تخزين سحابي آمن لرفع الملفات ومشاركتها والتحكم في الوصول إليها." },
  "p-elearning": { en: "E-Learning Platform", title: "منصة التعلّم الإلكتروني", description: "منصة تعلّم مصغّرة تضم مقررات واختبارات ومتابعة للتقدّم." },
  "p-shop": { en: "Campus Marketplace", title: "سوق الحرم الجامعي", description: "مكان للطلاب لبيع وشراء وتبادل الكتب والأدوات المستعملة." },
  "p-chat": { en: "Study Group Chat", title: "محادثة مجموعات الدراسة", description: "غرف محادثة فورية لمجموعات الدراسة مع مشاركة الملفات والتذكيرات." },
  "p-recommender": { en: "Course Recommender", title: "مُرشّح المقررات", description: "يقترح مقررات اختيارية بناءً على الدرجات والاهتمامات والأهداف المهنية." },
  "p-map": { en: "Campus Navigator", title: "دليل الحرم الجامعي", description: "خريطة تفاعلية للحرم تجد القاعات والمكاتب وأقصر طريق إليها." },
  "p-portfolio": { en: "Personal Portfolio Site", title: "موقع معرض أعمالي", description: "موقع متجاوب يعرض مشاريعي ومهاراتي وسيرتي الذاتية." },
  "p-game": { en: "Algorithm Visualizer", title: "مُصوّر الخوارزميات", description: "عروض متحركة لخوارزميات الترتيب والرسوم البيانية للمراجعة." },
};

export function projectText(p: Project, locale: "en" | "ar"): { title: string; description: string } {
  const ar = SAMPLE_TEXT_AR[p.id];
  if (locale === "ar" && ar && p.title === ar.en) return { title: ar.title, description: ar.description };
  return { title: p.title, description: p.description };
}
