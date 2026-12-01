import { DEMO_NOW, demoDate } from "./demo-clock";

/** Private notes: categories, sample notes, filtering/sorting rules. Stored in the browser until a backend exists. */

export const NOTE_CATEGORIES = ["study", "lecture", "project", "personal"] as const;
export type NoteCategory = (typeof NOTE_CATEGORIES)[number];

export const NOTE_TONES = ["violet", "green", "amber", "pink", "blue"] as const;
export type NoteTone = (typeof NOTE_TONES)[number];

export type Note = {
  id: string;
  title: string;
  content: string;
  category: NoteCategory;
  /** Icon tile colour; defaults to the category colour. */
  tone?: NoteTone;
  pinned?: boolean;
  /** Archived notes are hidden from the library until "Archived" is switched on. */
  archived?: boolean;
  createdAt: string;
  updatedAt: string;
};

export type NoteFilter = "all" | NoteCategory;
export type NoteSort = "updated" | "created" | "title";
export type NoteDateRange = "any" | "7d" | "30d";

export const categoryTone: Record<NoteCategory, NoteTone> = {
  study: "violet",
  lecture: "green",
  project: "amber",
  personal: "pink",
};

export const noteTone = (n: Pick<Note, "tone" | "category">): NoteTone => n.tone ?? categoryTone[n.category];

export const NOTE_TITLE_MAX = 120;
export const NOTE_CONTENT_MAX = 5000;

export const sampleNotes: Note[] = [
  {
    id: "db-normalization",
    title: "Database Normalization",
    content: "Key concepts, normal forms (1NF, 2NF, 3NF), and examples for removing redundancy and update anomalies.",
    category: "study",
    pinned: true,
    createdAt: demoDate(-12, "10:00"),
    updatedAt: demoDate(-1, "09:30"),
  },
  {
    id: "lecture-3-ml",
    title: "Lecture 3: Machine Learning",
    content: "Main ideas, algorithms overview, and important terms: supervised vs. unsupervised learning, overfitting, bias and variance.",
    category: "lecture",
    createdAt: demoDate(-13, "08:00"),
    updatedAt: demoDate(-3, "14:00"),
  },
  {
    id: "capstone-ideas",
    title: "Capstone Project Ideas",
    content: "Potential topics, datasets, and scope considerations for the final-year capstone project.",
    category: "project",
    createdAt: demoDate(-20, "12:00"),
    updatedAt: demoDate(-5, "16:00"),
  },
  {
    id: "personal-growth",
    title: "Personal Growth",
    content: "Goals for this semester, habits, and improvement plan: sleep schedule, reading 20 minutes daily, weekly review.",
    category: "personal",
    createdAt: demoDate(-22, "07:00"),
    updatedAt: demoDate(-22, "07:30"),
  },
  {
    id: "algorithm-complexity",
    title: "Algorithm Complexity",
    content: "Big O notation, common complexities, and examples comparing linear, logarithmic, and quadratic algorithms.",
    category: "study",
    tone: "blue",
    createdAt: demoDate(-25, "11:00"),
    updatedAt: demoDate(-9, "18:00"),
  },
  {
    id: "system-design",
    title: "System Design Notes",
    content: "High-level design, components, and communication flow between services, queues, and caches.",
    category: "study",
    createdAt: demoDate(-30, "09:00"),
    updatedAt: demoDate(-26, "10:00"),
  },
];

const SAMPLE_NOTE_AR: Record<string, { en: string; title: string; content: string }> = {
  "db-normalization": {
    en: "Database Normalization",
    title: "تطبيع قواعد البيانات",
    content: "المفاهيم الأساسية والصيغ الطبيعية (1NF و2NF و3NF) وأمثلة لإزالة التكرار وشذوذ التحديث.",
  },
  "lecture-3-ml": {
    en: "Lecture 3: Machine Learning",
    title: "المحاضرة 3: تعلّم الآلة",
    content: "الأفكار الرئيسية ونظرة عامة على الخوارزميات والمصطلحات المهمة: التعلم الموجّه وغير الموجّه، والإفراط في التخصيص، والانحياز والتباين.",
  },
  "capstone-ideas": {
    en: "Capstone Project Ideas",
    title: "أفكار مشروع التخرج",
    content: "مواضيع محتملة ومجموعات بيانات واعتبارات النطاق لمشروع التخرج في السنة الأخيرة.",
  },
  "personal-growth": {
    en: "Personal Growth",
    title: "التطوير الشخصي",
    content: "أهداف هذا الفصل والعادات وخطة التحسين: جدول النوم، والقراءة 20 دقيقة يوميًا، ومراجعة أسبوعية.",
  },
  "algorithm-complexity": {
    en: "Algorithm Complexity",
    title: "تعقيد الخوارزميات",
    content: "ترميز Big O والتعقيدات الشائعة وأمثلة تقارن بين الخوارزميات الخطية واللوغاريتمية والتربيعية.",
  },
  "system-design": {
    en: "System Design Notes",
    title: "ملاحظات تصميم الأنظمة",
    content: "التصميم عالي المستوى والمكوّنات وتدفّق الاتصال بين الخدمات وقوائم الانتظار والذاكرة المؤقتة.",
  },
};

/** Untouched sample notes show their Arabic wording in Arabic; user-written notes show as typed. */
export function noteText(note: Note, locale: "en" | "ar"): { title: string; content: string } {
  const ar = SAMPLE_NOTE_AR[note.id];
  if (locale === "ar" && ar && note.title === ar.en) return { title: ar.title, content: ar.content };
  return { title: note.title, content: note.content };
}

const DAY = 24 * 60 * 60 * 1000;

export type NoteQuery = {
  filter: NoteFilter;
  search?: string;
  sort?: NoteSort;
  range?: NoteDateRange;
  pinnedOnly?: boolean;
  /** true = only archived notes; default = only active (non-archived) notes. */
  archived?: boolean;
  now?: Date;
};

/** Every word of the search must appear in the title or content (English or Arabic wording). */
function matchesSearch(note: Note, search: string): boolean {
  const words = search.toLocaleLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return true;
  const en = noteText(note, "en");
  const ar = noteText(note, "ar");
  const hay = [en.title, en.content, ar.title, ar.content].join(" ").toLocaleLowerCase();
  return words.every((w) => hay.includes(w));
}

/** Applies category, search, date range and pinned filters, then sorts. Pinned notes always come first. */
export function queryNotes(notes: Note[], q: NoteQuery): Note[] {
  const now = (q.now ?? DEMO_NOW).getTime();
  const range = q.range ?? "any";
  const sort = q.sort ?? "updated";
  const out = notes.filter((n) => {
    if (q.filter !== "all" && n.category !== q.filter) return false;
    if (!!n.archived !== !!q.archived) return false;
    if (q.pinnedOnly && !n.pinned) return false;
    if (range !== "any") {
      const days = range === "7d" ? 7 : 30;
      if (now - new Date(n.updatedAt).getTime() > days * DAY) return false;
    }
    return matchesSearch(n, q.search ?? "");
  });
  const cmp = (a: Note, b: Note) => {
    if (sort === "title") return a.title.localeCompare(b.title);
    const key = sort === "created" ? "createdAt" : "updatedAt";
    return new Date(b[key]).getTime() - new Date(a[key]).getTime();
  };
  return out.sort((a, b) => Number(!!b.pinned) - Number(!!a.pinned) || cmp(a, b));
}
