import { demoDate } from "./demo-clock";

export const TASK_TYPES = ["Assignment", "Project", "Quiz", "Exam", "Reading", "Lab"] as const;
export const TASK_PRIORITIES = ["Low", "Medium", "High", "Critical"] as const;
export const TASK_STATUSES = ["Not started", "In progress", "Completed"] as const;

export type TaskType = (typeof TASK_TYPES)[number];
export type TaskPriority = (typeof TASK_PRIORITIES)[number];
export type TaskStatus = (typeof TASK_STATUSES)[number];

export type AcademicTask = {
  id: string;
  title: string;
  description: string;
  type: TaskType;
  priority: TaskPriority;
  status: TaskStatus;
  /** ISO string, or null when no due date is set */
  dueAt: string | null;
  estimatedMinutes: number;
  actualMinutes: number;
  course: string | null;
  progress: number;
};

export const COURSES = [
  "CS490 Senior Capstone Design",
  "CS450 Machine Learning",
  "CS410 Algorithms",
  "CS340 Database Systems",
  "RM210 Research Methods",
];

/** Dates are relative to the demo clock (Thu 26 Nov 2026) so the Dashboard, Planner and Tasks agree. */
export const sampleTasks: AcademicTask[] = [
  {
    id: "capstone-1",
    title: "Overdue Capstone Phase 1",
    description:
      "Complete the first phase of the capstone project, including design, requirements, and a brief implementation plan.",
    type: "Project",
    priority: "High",
    status: "In progress",
    dueAt: demoDate(-3),
    estimatedMinutes: 120,
    actualMinutes: 45,
    course: "CS490 Senior Capstone Design",
    progress: 40,
  },
  {
    id: "quiz-4",
    title: "Missed Quiz 4",
    description: "Retake Quiz 4 to demonstrate your understanding of the covered topics and update your grade.",
    type: "Quiz",
    priority: "High",
    status: "Not started",
    dueAt: demoDate(-2),
    estimatedMinutes: 30,
    actualMinutes: 0,
    course: "CS450 Machine Learning",
    progress: 0,
  },
  {
    id: "homework-late",
    title: "Late Homework Submission",
    description: "Submit the remaining homework problems, including your final answers and brief explanations.",
    type: "Assignment",
    priority: "High",
    status: "Not started",
    dueAt: demoDate(-1),
    estimatedMinutes: 60,
    actualMinutes: 0,
    course: "CS410 Algorithms",
    progress: 0,
  },
  {
    id: "research-proposal",
    title: "Submit Research Proposal",
    description: "Finish the problem statement and references, then submit the proposal to Dr. Salem.",
    type: "Assignment",
    priority: "Medium",
    status: "In progress",
    dueAt: demoDate(0, "18:00"),
    estimatedMinutes: 180,
    actualMinutes: 120,
    course: "RM210 Research Methods",
    progress: 70,
  },
  {
    id: "db-quiz-revision",
    title: "Revise for Database Systems Quiz",
    description: "Revise SQL joins and normalization before the quiz on Sunday morning.",
    type: "Quiz",
    priority: "High",
    status: "Not started",
    dueAt: demoDate(2),
    estimatedMinutes: 120,
    actualMinutes: 0,
    course: "CS340 Database Systems",
    progress: 0,
  },
  {
    id: "capstone-arch",
    title: "Finalize Capstone Architecture",
    description: "Agree the system architecture with your team and record the decisions in the design document.",
    type: "Project",
    priority: "Critical",
    status: "In progress",
    dueAt: demoDate(7),
    estimatedMinutes: 240,
    actualMinutes: 90,
    course: "CS490 Senior Capstone Design",
    progress: 40,
  },
  {
    id: "project-docs",
    title: "Update Project Documentation",
    description: "Bring the README, API notes and architecture diagrams up to date for the capstone review.",
    type: "Assignment",
    priority: "Critical",
    status: "Not started",
    dueAt: demoDate(7),
    estimatedMinutes: 90,
    actualMinutes: 0,
    course: "CS490 Senior Capstone Design",
    progress: 0,
  },
];

export const TASK_FILTERS = ["all", "active", "overdue", "dueSoon", "completed"] as const;
export type TaskFilter = (typeof TASK_FILTERS)[number];

/** How far ahead a task counts as "due soon". */
export const DUE_SOON_DAYS = 7;

export function isOverdue(task: AcademicTask, now: Date): boolean {
  if (task.status === "Completed" || !task.dueAt) return false;
  return new Date(task.dueAt).getTime() < now.getTime();
}

export function isDueSoon(task: AcademicTask, now: Date): boolean {
  if (task.status === "Completed" || !task.dueAt) return false;
  const due = new Date(task.dueAt).getTime();
  return due >= now.getTime() && due <= now.getTime() + DUE_SOON_DAYS * 24 * 60 * 60 * 1000;
}

export function filterTasks(tasks: AcademicTask[], filter: TaskFilter, now: Date): AcademicTask[] {
  switch (filter) {
    case "active":
      return tasks.filter((t) => t.status === "In progress");
    case "overdue":
      return tasks.filter((t) => isOverdue(t, now));
    case "dueSoon":
      return tasks.filter((t) => isDueSoon(t, now));
    case "completed":
      return tasks.filter((t) => t.status === "Completed");
    default:
      return tasks;
  }
}

/** Keeps status and progress consistent: Completed means 100%, 100% means Completed. */
export function normalizeTask(task: AcademicTask): AcademicTask {
  const progress = Math.min(100, Math.max(0, Math.round(task.progress)));
  if (task.status === "Completed") return { ...task, progress: 100 };
  if (progress === 100) return { ...task, progress, status: "Completed" };
  return { ...task, progress };
}

/** Arabic names for the built-in courses (stored values stay in English). */
export const COURSE_NAMES_AR: Record<string, string> = {
  "CS490 Senior Capstone Design": "CS490 تصميم مشروع التخرج",
  "CS450 Machine Learning": "CS450 تعلّم الآلة",
  "CS410 Algorithms": "CS410 الخوارزميات",
  "CS340 Database Systems": "CS340 أنظمة قواعد البيانات",
  "RM210 Research Methods": "RM210 مناهج البحث",
};

export function courseName(course: string, locale: "en" | "ar"): string {
  return locale === "ar" ? (COURSE_NAMES_AR[course] ?? course) : course;
}

/** Arabic text for the sample tasks, keyed by id and the original English title. */
const SAMPLE_TEXT_AR: Record<string, { en: string; title: string; description: string }> = {
  "capstone-1": {
    en: "Overdue Capstone Phase 1",
    title: "المرحلة الأولى المتأخرة من مشروع التخرج",
    description: "أكمل المرحلة الأولى من مشروع التخرج، بما في ذلك التصميم والمتطلبات وخطة تنفيذ مختصرة.",
  },
  "quiz-4": {
    en: "Missed Quiz 4",
    title: "الاختبار القصير 4 الفائت",
    description: "أعد الاختبار القصير 4 لإثبات فهمك للموضوعات المشمولة وتحديث درجتك.",
  },
  "homework-late": {
    en: "Late Homework Submission",
    title: "تسليم الواجب المتأخر",
    description: "سلّم مسائل الواجب المتبقية، مع إجاباتك النهائية وشروحات موجزة.",
  },
  "research-proposal": {
    en: "Submit Research Proposal",
    title: "تسليم مقترح البحث",
    description: "أنهِ بيان المشكلة والمراجع ثم سلّم المقترح إلى د. سالم.",
  },
  "db-quiz-revision": {
    en: "Revise for Database Systems Quiz",
    title: "المراجعة لاختبار أنظمة قواعد البيانات",
    description: "راجع الربط في SQL والتطبيع قبل اختبار صباح الأحد.",
  },
  "capstone-arch": {
    en: "Finalize Capstone Architecture",
    title: "إنهاء بنية مشروع التخرج",
    description: "اتفق مع فريقك على بنية النظام ودوّن القرارات في وثيقة التصميم.",
  },
  "project-docs": {
    en: "Update Project Documentation",
    title: "تحديث توثيق المشروع",
    description: "حدّث ملف README وملاحظات الواجهات ومخططات البنية قبل مراجعة المشروع.",
  },
};

/** Title/description to show: sample tasks are translated until the student edits them. */
export function taskText(task: AcademicTask, locale: "en" | "ar"): { title: string; description: string } {
  const ar = SAMPLE_TEXT_AR[task.id];
  if (locale === "ar" && ar && task.title === ar.en) return { title: ar.title, description: ar.description };
  return { title: task.title, description: task.description };
}

const PRIORITY_RANK: Record<TaskPriority, number> = { Critical: 3, High: 2, Medium: 1, Low: 0 };
const time = (t: AcademicTask) => (t.dueAt ? new Date(t.dueAt).getTime() : Number.POSITIVE_INFINITY);

/** The next 3 (by default) unfinished tasks that are not overdue yet, soonest first (priority breaks ties). */
export function upcomingTasks(tasks: AcademicTask[], now: Date, limit = 3): AcademicTask[] {
  return tasks
    .filter((t) => t.status !== "Completed" && t.dueAt !== null && !isOverdue(t, now))
    .sort((a, b) => time(a) - time(b) || PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority])
    .slice(0, limit);
}

/** "Next best action": the unfinished, not-overdue task with the highest priority, then the nearest deadline. */
export function pickNextAction(tasks: AcademicTask[], now: Date): AcademicTask | null {
  const open = tasks.filter((t) => t.status !== "Completed" && !isOverdue(t, now));
  open.sort((a, b) => PRIORITY_RANK[b.priority] - PRIORITY_RANK[a.priority] || time(a) - time(b));
  return open[0] ?? null;
}

/** Headline numbers for the Dashboard, always derived from the task list so the pages cannot disagree. */
export function taskStats(tasks: AcademicTask[], now: Date) {
  return {
    total: tasks.length,
    completed: tasks.filter((t) => t.status === "Completed").length,
    overdue: tasks.filter((t) => isOverdue(t, now)).length,
    dueSoon: tasks.filter((t) => isDueSoon(t, now)).length,
    inProgress: tasks.filter((t) => t.status === "In progress").length,
  };
}
