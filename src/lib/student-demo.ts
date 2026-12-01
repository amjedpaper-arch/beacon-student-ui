import type { Localized } from "./i18n";

/**
 * One fictional CS student (Ghada Ahmed) shared across the student prototype pages.
 * Everything here is sample data for the design demo — nothing is sent or saved on a server.
 */
type L = Localized;
const l = (en: string, ar: string): L => ({ en, ar });

export type CourseStatus = "active" | "completed" | "available";
export type Topic = { id: string; title: L; status: "done" | "current" | "locked" | "todo"; minutes: number };
export type Course = {
  id: string; code: string; name: L; instructor: L; credits: number; progress: number; status: CourseStatus;
  tone: "blue" | "violet" | "green" | "amber" | "pink"; schedule: L; grade?: string; description: L; topics: Topic[]; skills: string[];
};
const t = (id: string, en: string, ar: string, status: Topic["status"], minutes = 45): Topic => ({ id, title: l(en, ar), status, minutes });

export const courses: Course[] = [
  { id: "cs490", code: "CS490", name: l("Senior Capstone Design", "تصميم مشروع التخرج"), instructor: l("Dr. Sara Al-Qahtani", "د. سارة القحطاني"), credits: 4, progress: 62, status: "active", tone: "violet", schedule: l("Sun · Tue 10:00", "الأحد · الثلاثاء 10:00"), grade: "A-", skills: ["react", "teamwork", "arch"],
    description: l("Plan, build and present a full software product with a team.", "خطّط وابنِ واعرض منتجاً برمجياً متكاملاً مع فريق."),
    topics: [t("c1", "Requirements & scope", "المتطلبات والنطاق", "done"), t("c2", "System architecture", "بنية النظام", "current", 60), t("c3", "Sprint planning", "تخطيط السبرنت", "todo"), t("c4", "Testing strategy", "استراتيجية الاختبار", "todo"), t("c5", "Final presentation", "العرض النهائي", "locked")] },
  { id: "cs450", code: "CS450", name: l("Machine Learning", "تعلّم الآلة"), instructor: l("Dr. Omar Haddad", "د. عمر حداد"), credits: 3, progress: 48, status: "active", tone: "blue", schedule: l("Mon · Wed 12:00", "الاثنين · الأربعاء 12:00"), grade: "B+", skills: ["python", "ml", "data"],
    description: l("Supervised and unsupervised learning, evaluation and real datasets.", "التعلّم الموجّه وغير الموجّه وتقييم النماذج على بيانات حقيقية."),
    topics: [t("m1", "Linear regression", "الانحدار الخطي", "done"), t("m2", "Classification", "التصنيف", "done"), t("m3", "Neural networks", "الشبكات العصبية", "current", 75), t("m4", "Clustering", "التجميع", "todo"), t("m5", "Model evaluation", "تقييم النماذج", "locked")] },
  { id: "cs410", code: "CS410", name: l("Algorithms", "الخوارزميات"), instructor: l("Dr. Lina Mansour", "د. لينا منصور"), credits: 3, progress: 71, status: "active", tone: "green", schedule: l("Sun · Tue 13:00", "الأحد · الثلاثاء 13:00"), grade: "A", skills: ["algo", "python"],
    description: l("Design and analysis of efficient algorithms.", "تصميم وتحليل الخوارزميات الفعّالة."),
    topics: [t("a1", "Complexity", "التعقيد الزمني", "done"), t("a2", "Divide & conquer", "فرّق تسد", "done"), t("a3", "Dynamic programming", "البرمجة الديناميكية", "current", 90), t("a4", "Graphs", "المخططات", "todo")] },
  { id: "cs340", code: "CS340", name: l("Database Systems", "أنظمة قواعد البيانات"), instructor: l("Dr. Khalid Nasser", "د. خالد ناصر"), credits: 3, progress: 34, status: "active", tone: "amber", schedule: l("Mon · Wed 09:00", "الاثنين · الأربعاء 09:00"), grade: "B", skills: ["sql", "data"],
    description: l("Relational modelling, SQL, transactions and indexing.", "النمذجة العلائقية وSQL والمعاملات والفهرسة."),
    topics: [t("d1", "ER modelling", "نمذجة الكيانات", "done"), t("d2", "SQL joins", "الربط في SQL", "current"), t("d3", "Normalization", "التطبيع", "todo"), t("d4", "Transactions", "المعاملات", "locked")] },
  { id: "rm210", code: "RM210", name: l("Research Methods", "مناهج البحث"), instructor: l("Dr. Huda Salem", "د. هدى سالم"), credits: 2, progress: 100, status: "completed", tone: "pink", schedule: l("Thu 10:00", "الخميس 10:00"), grade: "A", skills: ["writing"],
    description: l("Academic writing, literature review and research design.", "الكتابة الأكاديمية ومراجعة الأدبيات وتصميم البحث."),
    topics: [t("r1", "Literature review", "مراجعة الأدبيات", "done"), t("r2", "Research design", "تصميم البحث", "done")] },
  { id: "cs460", code: "CS460", name: l("Computer Networks", "شبكات الحاسب"), instructor: l("Dr. Faisal Amin", "د. فيصل أمين"), credits: 3, progress: 0, status: "available", tone: "blue", schedule: l("Next term", "الفصل القادم"), skills: ["net"],
    description: l("Protocols, routing, and how the internet works.", "البروتوكولات والتوجيه وكيف يعمل الإنترنت."), topics: [t("n1", "OSI model", "نموذج OSI", "todo"), t("n2", "TCP/IP", "TCP/IP", "todo")] },
  { id: "cs470", code: "CS470", name: l("Cloud Computing", "الحوسبة السحابية"), instructor: l("Dr. Reem Saad", "د. ريم سعد"), credits: 3, progress: 0, status: "available", tone: "green", schedule: l("Next term", "الفصل القادم"), skills: ["cloud"],
    description: l("Deploy and scale applications on the cloud.", "انشر التطبيقات ووسّعها على السحابة."), topics: [t("k1", "Virtualization", "المحاكاة الافتراضية", "todo")] },
];

export type Skill = { id: string; name: L; category: "technical" | "soft" | "data"; level: number; target: number; courses: string[] };
export const skills: Skill[] = [
  { id: "python", name: l("Python", "بايثون"), category: "technical", level: 4, target: 5, courses: ["cs450", "cs410"] },
  { id: "react", name: l("React", "React"), category: "technical", level: 3, target: 4, courses: ["cs490"] },
  { id: "sql", name: l("SQL", "SQL"), category: "data", level: 2, target: 4, courses: ["cs340"] },
  { id: "ml", name: l("Machine Learning", "تعلّم الآلة"), category: "data", level: 2, target: 4, courses: ["cs450"] },
  { id: "algo", name: l("Algorithms", "الخوارزميات"), category: "technical", level: 3, target: 4, courses: ["cs410"] },
  { id: "data", name: l("Data analysis", "تحليل البيانات"), category: "data", level: 3, target: 4, courses: ["cs450", "cs340"] },
  { id: "arch", name: l("System design", "تصميم الأنظمة"), category: "technical", level: 2, target: 4, courses: ["cs490"] },
  { id: "cloud", name: l("Cloud basics", "أساسيات السحابة"), category: "technical", level: 1, target: 3, courses: ["cs470"] },
  { id: "teamwork", name: l("Teamwork", "العمل الجماعي"), category: "soft", level: 4, target: 5, courses: ["cs490"] },
  { id: "writing", name: l("Academic writing", "الكتابة الأكاديمية"), category: "soft", level: 4, target: 4, courses: ["rm210"] },
];
export const levelNames: L[] = [l("None", "لا يوجد"), l("Beginner", "مبتدئ"), l("Basic", "أساسي"), l("Intermediate", "متوسط"), l("Advanced", "متقدم"), l("Expert", "خبير")];

export type Resource = { id: string; title: L; kind: "video" | "article" | "course" | "book"; minutes: number; skill: string; bookmarked: boolean; source: string };
export const resources: Resource[] = [
  { id: "res1", title: l("Neural Networks from Scratch", "الشبكات العصبية من الصفر"), kind: "video", minutes: 40, skill: "ml", bookmarked: true, source: "YouTube" },
  { id: "res2", title: l("SQL Joins Visual Guide", "دليل مرئي للربط في SQL"), kind: "article", minutes: 12, skill: "sql", bookmarked: false, source: "Beacon Library" },
  { id: "res3", title: l("Dynamic Programming Patterns", "أنماط البرمجة الديناميكية"), kind: "article", minutes: 20, skill: "algo", bookmarked: true, source: "Beacon Library" },
  { id: "res4", title: l("React Architecture Handbook", "دليل بنية React"), kind: "book", minutes: 180, skill: "react", bookmarked: false, source: "O'Reilly" },
  { id: "res5", title: l("Intro to AWS Cloud", "مقدمة في سحابة AWS"), kind: "course", minutes: 240, skill: "cloud", bookmarked: false, source: "AWS Skill Builder" },
  { id: "res6", title: l("System Design Primer", "مدخل إلى تصميم الأنظمة"), kind: "article", minutes: 35, skill: "arch", bookmarked: true, source: "GitHub" },
];

export type Session = { id: string; day: number; start: string; end: string; title: L; course: string; kind: "session" | "class" | "due"; done?: boolean; conflict?: boolean; /** id of the academic task this item belongs to (see lib/tasks.ts) */ taskId?: string };
/**
 * day 0 = Sunday. Times are Riyadh time (GMT+3). "Today" in the prototype is Thursday 26 Nov 2026 (lib/demo-clock.ts),
 * so earlier days are mostly done, and the due dates mirror the sample tasks in lib/tasks.ts.
 */
const sess = (id: string, day: number, start: string, end: string, en: string, ar: string, course: string, kind: Session["kind"], extra: Partial<Session> = {}): Session => ({ id, day, start, end, title: l(en, ar), course, kind, ...extra });
export const weekSessions: Session[] = [
  sess("s1", 0, "10:00", "11:30", "Capstone lecture", "محاضرة مشروع التخرج", "cs490", "class"),
  sess("s2", 0, "16:00", "17:30", "Study: DP practice", "مذاكرة: تمارين البرمجة الديناميكية", "cs410", "session", { done: true, taskId: "homework-late" }),
  sess("s3", 1, "09:00", "10:30", "Databases lecture", "محاضرة قواعد البيانات", "cs340", "class"),
  sess("s12", 1, "09:00", "09:00", "Due: Capstone Phase 1", "موعد: المرحلة الأولى من مشروع التخرج", "cs490", "due", { taskId: "capstone-1" }),
  sess("s5", 2, "09:00", "09:00", "Due: Quiz 4 retake", "موعد: إعادة الاختبار القصير 4", "cs450", "due", { taskId: "quiz-4" }),
  sess("s6", 2, "13:00", "14:30", "Algorithms lecture", "محاضرة الخوارزميات", "cs410", "class"),
  sess("s7", 2, "14:00", "15:00", "Team sync", "اجتماع الفريق", "cs490", "session", { done: true }),
  sess("s8", 3, "12:00", "13:30", "ML lecture", "محاضرة تعلّم الآلة", "cs450", "class"),
  sess("s13", 3, "09:00", "09:00", "Due: Late homework", "موعد: الواجب المتأخر", "cs410", "due", { taskId: "homework-late" }),
  sess("s9", 3, "18:00", "19:30", "Study: neural networks", "مذاكرة: الشبكات العصبية", "cs450", "session", { done: true, taskId: "quiz-4" }),
  sess("s14", 4, "10:00", "11:30", "Research Methods class", "محاضرة مناهج البحث", "rm210", "class"),
  sess("s10", 4, "18:00", "18:00", "Due: Research proposal", "موعد: مقترح البحث", "rm210", "due", { taskId: "research-proposal" }),
  sess("s11", 4, "15:00", "16:30", "Capstone architecture work", "العمل على بنية المشروع", "cs490", "session", { taskId: "capstone-arch" }),
  sess("s4", 4, "19:00", "20:00", "Revise SQL joins", "مراجعة الربط في SQL", "cs340", "session", { taskId: "db-quiz-revision" }),
  sess("s15", 6, "17:00", "18:30", "Final revision: Database quiz", "المراجعة الأخيرة: اختبار قواعد البيانات", "cs340", "session", { taskId: "db-quiz-revision" }),
];
/** Last week: finished study sessions plus one that was missed (a candidate to carry forward). Classes repeat from this week. */
export const lastWeekSessions: Session[] = [
  sess("lw1", 0, "16:00", "17:00", "Study: recursion review", "مذاكرة: مراجعة التراجع", "cs410", "session", { done: true }),
  sess("lw2", 2, "18:00", "19:30", "Study: SQL basics", "مذاكرة: أساسيات SQL", "cs340", "session", { done: true }),
  sess("lw3", 3, "17:00", "18:00", "Study: regression notes", "مذاكرة: ملاحظات الانحدار", "cs450", "session"),
  sess("lw4", 4, "09:00", "09:00", "Due: Lab report", "موعد: تقرير المختبر", "cs340", "due"),
];
/** Next week: due dates that mirror the sample tasks, plus one planned session. */
export const nextWeekSessions: Session[] = [
  sess("nw1", 0, "09:00", "09:00", "Due: Database quiz", "موعد: اختبار قواعد البيانات", "cs340", "due", { taskId: "db-quiz-revision" }),
  sess("nw2", 2, "16:00", "17:00", "Study: graph algorithms", "مذاكرة: خوارزميات المخططات", "cs410", "session"),
  sess("nw3", 4, "09:00", "09:00", "Due: Capstone architecture", "موعد: بنية مشروع التخرج", "cs490", "due", { taskId: "capstone-arch" }),
  sess("nw4", 4, "09:00", "09:00", "Due: Project documentation", "موعد: توثيق المشروع", "cs490", "due", { taskId: "project-docs" }),
];

export type Role = { id: string; title: L; readiness: number; salary: string; skills: { skill: string; need: number }[]; description: L };
export const roles: Role[] = [
  { id: "ml-eng", title: l("Machine Learning Engineer", "مهندس تعلّم آلة"), readiness: 58, salary: "SAR 14k–22k", description: l("Build and ship ML models into real products.", "ابنِ نماذج تعلّم آلة وأدخلها في منتجات حقيقية."), skills: [{ skill: "python", need: 5 }, { skill: "ml", need: 4 }, { skill: "data", need: 4 }, { skill: "cloud", need: 3 }] },
  { id: "fullstack", title: l("Full-stack Developer", "مطوّر ويب متكامل"), readiness: 72, salary: "SAR 11k–18k", description: l("Design and build web apps end to end.", "صمّم وابنِ تطبيقات ويب من البداية للنهاية."), skills: [{ skill: "react", need: 4 }, { skill: "sql", need: 3 }, { skill: "arch", need: 3 }, { skill: "teamwork", need: 4 }] },
  { id: "data-analyst", title: l("Data Analyst", "محلّل بيانات"), readiness: 64, salary: "SAR 9k–15k", description: l("Turn data into decisions with SQL and dashboards.", "حوّل البيانات إلى قرارات باستخدام SQL ولوحات المعلومات."), skills: [{ skill: "sql", need: 4 }, { skill: "data", need: 4 }, { skill: "python", need: 3 }, { skill: "writing", need: 3 }] },
];

export type Badge = { id: string; name: L; description: L; earned: boolean; icon: "flame" | "star" | "trophy" | "book" | "target" | "zap" | "heart" | "code" };
export const badges: Badge[] = [
  { id: "b1", name: l("First Steps", "الخطوات الأولى"), description: l("Complete your first task", "أكمل أول مهمة"), earned: true, icon: "star" },
  { id: "b2", name: l("7-Day Streak", "سلسلة 7 أيام"), description: l("Study 7 days in a row", "ذاكر 7 أيام متتالية"), earned: true, icon: "flame" },
  { id: "b3", name: l("Bookworm", "محب القراءة"), description: l("Finish 10 resources", "أنهِ 10 مصادر"), earned: true, icon: "book" },
  { id: "b4", name: l("Code Builder", "صانع الكود"), description: l("Complete 3 projects", "أكمل 3 مشاريع"), earned: true, icon: "code" },
  { id: "b5", name: l("Sharp Shooter", "الدقيق"), description: l("Finish 5 tasks before deadline", "أنهِ 5 مهام قبل موعدها"), earned: false, icon: "target" },
  { id: "b6", name: l("Semester Champion", "بطل الفصل"), description: l("Reach level 10", "اوصل للمستوى 10"), earned: false, icon: "trophy" },
  { id: "b7", name: l("Lightning", "البرق"), description: l("Complete 3 sessions in a day", "أكمل 3 جلسات في يوم"), earned: false, icon: "zap" },
  { id: "b8", name: l("Mindful", "الهادئ"), description: l("Check in 14 days", "سجّل حالتك 14 يوماً"), earned: false, icon: "heart" },
];
export type Challenge = { id: string; title: L; description: L; progress: number; goal: number; points: number; endsIn: L; status: "active" | "completed" | "available" };
export const challenges: Challenge[] = [
  { id: "ch1", title: l("Focus Week", "أسبوع التركيز"), description: l("Complete 5 planned study sessions this week.", "أكمل 5 جلسات مذاكرة مخططة هذا الأسبوع."), progress: 3, goal: 5, points: 150, endsIn: l("3 days left", "باقي 3 أيام"), status: "active" },
  { id: "ch2", title: l("SQL Sprint", "تحدي SQL"), description: l("Finish 3 SQL resources and the practice quiz.", "أنهِ 3 مصادر SQL واختبار التدريب."), progress: 1, goal: 3, points: 120, endsIn: l("6 days left", "باقي 6 أيام"), status: "active" },
  { id: "ch3", title: l("Early Bird", "الطائر المبكر"), description: l("Submit 3 tasks a day early.", "سلّم 3 مهام قبل موعدها بيوم."), progress: 3, goal: 3, points: 100, endsIn: l("Completed", "مكتمل"), status: "completed" },
  { id: "ch4", title: l("Portfolio Polish", "تلميع ملف الأعمال"), description: l("Add evidence to 2 portfolio projects.", "أضف أدلة لمشروعين في ملف الأعمال."), progress: 0, goal: 2, points: 200, endsIn: l("Starts anytime", "ابدأ متى شئت"), status: "available" },
];
export const gamify = { points: 2480, level: 7, nextLevel: 3000, streak: 9, bestStreak: 14, rank: 12 };

export type Mood = 1 | 2 | 3 | 4 | 5;
/** The six days before the demo "today" (Thu 26 Nov); today's mood comes from the student's own check-in. */
export const moodHistory: { day: L; mood: Mood }[] = [
  { day: l("Fri", "جمعة"), mood: 4 }, { day: l("Sat", "سبت"), mood: 5 }, { day: l("Sun", "أحد"), mood: 4 },
  { day: l("Mon", "اثنين"), mood: 3 }, { day: l("Tue", "ثلاثاء"), mood: 2 }, { day: l("Wed", "أربعاء"), mood: 3 },
];
export const todayLabel: L = l("Thu", "خميس");

export type RecKind = "course" | "skill" | "resource" | "path" | "project" | "role";
export type Recommendation = { id: string; kind: RecKind; title: L; reason: L; match: number; link: string };
export const recommendations: Recommendation[] = [
  { id: "rec1", kind: "resource", title: l("SQL Joins Visual Guide", "دليل مرئي للربط في SQL"), reason: l("Your SQL level (Basic) is below what Data Analyst and Full-stack roles need, and your Database quiz is on Sunday.", "مستواك في SQL (أساسي) أقل مما تحتاجه وظائف تحليل البيانات والويب، واختبار قواعد البيانات يوم الأحد."), match: 94, link: "/resources" },
  { id: "rec2", kind: "path", title: l("Artificial Intelligence / Machine Learning", "الذكاء الاصطناعي / تعلّم الآلة"), reason: l("Matches your career goal (ML Engineer) and builds on CS450.", "يتوافق مع هدفك المهني (مهندس تعلّم آلة) ويبني على CS450."), match: 91, link: "/learning-paths" },
  { id: "rec3", kind: "course", title: l("CS470 Cloud Computing", "CS470 الحوسبة السحابية"), reason: l("Cloud is your largest skill gap for the ML Engineer role.", "السحابة أكبر فجوة مهارية لديك لوظيفة مهندس تعلّم الآلة."), match: 86, link: "/courses/cs470" },
  { id: "rec4", kind: "project", title: l("Build a movie recommender", "ابنِ نظام توصية أفلام"), reason: l("A portfolio project that proves Python, ML and data skills together.", "مشروع لملف أعمالك يثبت مهارات بايثون وتعلّم الآلة والبيانات معاً."), match: 82, link: "/projects" },
  { id: "rec5", kind: "skill", title: l("System design", "تصميم الأنظمة"), reason: l("Needed for your capstone architecture milestone this week.", "تحتاجها لمرحلة بنية مشروع التخرج هذا الأسبوع."), match: 79, link: "/skills" },
  { id: "rec6", kind: "role", title: l("Data Analyst", "محلّل بيانات"), reason: l("You're 64% ready — a strong alternative to your main goal.", "جاهزيتك 64٪ — بديل قوي لهدفك الأساسي."), match: 74, link: "/career" },
];

export type Notification = { id: string; title: L; body: L; time: L; read: boolean; kind: "task" | "course" | "badge" | "wellbeing" | "cv"; link: string };
export const notifications: Notification[] = [
  { id: "n1", title: l("Database quiz on Sunday", "اختبار قواعد البيانات يوم الأحد"), body: l("You planned a revision session tonight at 19:00.", "خططت لجلسة مراجعة الليلة الساعة 19:00."), time: l("10 min ago", "قبل 10 دقائق"), read: false, kind: "task", link: "/academic-tasks" },
  { id: "n2", title: l("Badge earned: Code Builder", "شارة جديدة: صانع الكود"), body: l("You completed 3 projects. +100 points.", "أكملت 3 مشاريع. +100 نقطة."), time: l("1 h ago", "قبل ساعة"), read: false, kind: "badge", link: "/achievements" },
  { id: "n3", title: l("New topic unlocked in CS450", "موضوع جديد في CS450"), body: l("Neural networks is ready to study.", "موضوع الشبكات العصبية جاهز للمذاكرة."), time: l("3 h ago", "قبل 3 ساعات"), read: false, kind: "course", link: "/courses/cs450" },
  { id: "n4", title: l("How are you feeling today?", "كيف حالك اليوم؟"), body: l("A 30-second check-in can help you plan your day.", "تسجيل حالتك في 30 ثانية يساعدك في تخطيط يومك."), time: l("Yesterday", "أمس"), read: true, kind: "wellbeing", link: "/wellbeing" },
  { id: "n5", title: l("Your CV is 100% complete", "سيرتك مكتملة 100٪"), body: l("It's ready to send with the Technical Focus template.", "جاهزة للإرسال بقالب التركيز التقني."), time: l("2 days ago", "قبل يومين"), read: true, kind: "cv", link: "/cv-builder" },
];

export const profile = {
  program: l("BSc Computer Science", "بكالوريوس علوم الحاسب"), university: l("Prince Sultan University", "جامعة الأمير سلطان"), year: l("Year 4 · Expected May 2027", "السنة الرابعة · التخرج مايو 2027"),
  gpa: "3.78", email: "ghada.ahmed@example.com", interests: ["ml", "react", "data", "arch"], goal: "ml-eng",
  bio: l("CS student who loves turning data into helpful products.", "طالبة علوم حاسب تحب تحويل البيانات إلى منتجات مفيدة."),
};

export const skillName = (id: string, ui: "en" | "ar") => skills.find((s) => s.id === id)?.name[ui] ?? id;
export const courseById = (id: string) => courses.find((c) => c.id === id);
