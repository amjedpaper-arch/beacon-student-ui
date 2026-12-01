export type CvLanguage = "en" | "ar";
export const sectionIds = ["summary", "experience", "education", "skills", "projects", "certifications", "achievements", "coursework", "languages", "additional"] as const;
export type CvSectionId = (typeof sectionIds)[number];
export type CvEntry = { id: string; title: string; organization: string; dates: string; detail: string; url: string };
export type CvSection = { id: CvSectionId; visible: boolean; entries: CvEntry[] };
export type CvData = {
  version: 1;
  language: CvLanguage;
  personal: { name: string; role: string; email: string; phone: string; location: string; website: string; github: string; linkedin: string; photo: string };
  sections: CvSection[];
};
export type CvTemplate = { id: string; name: { en: string; ar: string }; category: "minimal" | "creative" | "classic"; photo: boolean; nativeLanguage: CvLanguage; source: string; sidebar: CvSectionId[]; side: "left" | "right" | "none" };
export const cvTemplates: CvTemplate[] = [
  { id: "ember", name: { en: "Ember Creative", ar: "الإبداع البرتقالي" }, category: "creative", photo: true, nativeLanguage: "en", source: "Black and Orange Modern Resume.pptx", side: "right", sidebar: ["education", "skills", "languages", "coursework"] },
  { id: "counsel", name: { en: "Executive Counsel", ar: "المستشار التنفيذي" }, category: "classic", photo: true, nativeLanguage: "ar", source: "أسود وبني حديث سيرة ذاتية احترافية لمحامي ومستشار قانوني.pptx", side: "right", sidebar: ["education", "skills", "languages", "coursework", "certifications"] },
  { id: "lilac", name: { en: "Lilac Educator", ar: "المعلم البنفسجي" }, category: "creative", photo: true, nativeLanguage: "ar", source: "أزرق وأبيض بسيط معلمة سيرة ذاتية.pptx", side: "none", sidebar: [] },
  { id: "essential", name: { en: "Essential Professional", ar: "الاحترافي البسيط" }, category: "minimal", photo: false, nativeLanguage: "en", source: "Black and White Minimalist Professional Resume.pptx", side: "none", sidebar: [] },
  { id: "editorial", name: { en: "Editorial Designer", ar: "المصمم التحريري" }, category: "minimal", photo: false, nativeLanguage: "en", source: "Black and White Minimalist Graphic Designer Resume.pptx", side: "left", sidebar: ["summary", "skills", "languages", "additional", "coursework"] },
  { id: "technical", name: { en: "Technical Focus", ar: "التركيز التقني" }, category: "minimal", photo: false, nativeLanguage: "en", source: "White and Black Tech Professional Resume.pptx", side: "none", sidebar: [] },
  { id: "slate", name: { en: "Slate Classic", ar: "الكلاسيكي الرمادي" }, category: "classic", photo: true, nativeLanguage: "en", source: "Black White Minimalist CV Resume.pptx", side: "left", sidebar: ["education", "skills", "languages", "coursework", "certifications"] },
  { id: "copper", name: { en: "Copper Statement", ar: "الحضور البرتقالي" }, category: "creative", photo: true, nativeLanguage: "ar", source: "سيرة ذاتية Resume حديثة اسود وبرتقالي وكيل عقاري.pptx", side: "right", sidebar: ["education", "skills", "additional", "coursework", "certifications"] },
];
export const cvSectionLabels: Record<CvLanguage, Record<CvSectionId, string>> = {
  en: { summary: "Professional Summary", experience: "Work Experience", education: "Education", skills: "Technical Skills", projects: "Projects", certifications: "Certifications", achievements: "Achievements", coursework: "Relevant Coursework", languages: "Languages", additional: "Additional Information" },
  ar: { summary: "الملف الشخصي", experience: "الخبرات المهنية", education: "التعليم", skills: "المهارات التقنية", projects: "المشاريع", certifications: "الشهادات", achievements: "الإنجازات", coursework: "المقررات ذات الصلة", languages: "اللغات", additional: "معلومات إضافية" },
};
const entry = (id: string, title: string, organization = "", dates = "", detail = "", url = ""): CvEntry => ({ id, title, organization, dates, detail, url });
export function createCv(language: CvLanguage = "en", sample = true): CvData {
  const ar = language === "ar";
  const content: Record<CvSectionId, CvEntry[]> = {
    summary: [entry("summary-1", "", "", "", ar ? "طالبة علوم حاسب شغوفة بتطوير تطبيقات الويب وتجربة المستخدم. أمتلك خبرة عملية في React وPython وبناء حلول تركز على احتياجات المستخدم. أسعى إلى فرصة تدريب أساهم فيها بمهاراتي التقنية وأطوّر خبرتي ضمن فريق مبتكر." : "Computer science student passionate about thoughtful digital experiences. Hands-on experience with React, Python, and user-centered development. Seeking a software engineering internship to contribute to meaningful products and grow within a collaborative team.")],
    experience: [entry("experience-1", ar ? "متدربة تطوير برمجيات" : "Software Engineering Intern", ar ? "شركة مدار للتقنية" : "Madar Technology", "Jun 2026 – Aug 2026", ar ? "طوّرت لوحة تحكم باستخدام React حسّنت كفاءة متابعة الطلبات.\nتعاونت مع فريق متعدد التخصصات وأضفت اختبارات للميزات الرئيسية." : "Built a React dashboard that streamlined internal request tracking.\nCollaborated with a cross-functional team and added tests for key workflows."), entry("experience-2", ar ? "قائدة فريق تقني" : "Student Developer & Team Lead", ar ? "نادي الحاسب الجامعي" : "University Computing Club", "Sep 2025 – May 2026", ar ? "قدت فريقاً من أربعة طلاب لتطوير موقع فعاليات الجامعة.\nنظّمت ورش عمل في أساسيات تطوير الويب." : "Led four students in delivering a university events website.\nOrganized introductory web development workshops.")],
    education: [entry("education-1", ar ? "بكالوريوس علوم الحاسب" : "BSc in Computer Science", ar ? "جامعة الأمير سلطان" : "Prince Sultan University", "2023 – 2027", ar ? "المعدل: 3.78 / 4.00 · متوقع التخرج في مايو 2027" : "GPA: 3.78 / 4.00 · Expected graduation May 2027")],
    skills: [entry("skills-1", ar ? "البرمجة" : "Programming", "", "", "Python, TypeScript, Java, SQL"), entry("skills-2", ar ? "تطوير الويب" : "Web Development", "", "", "React, HTML, CSS, Node.js"), entry("skills-3", ar ? "الأدوات" : "Tools & Methods", "", "", "Git, Figma, REST APIs, Agile")],
    projects: [entry("projects-1", ar ? "منصة تنظيم الدراسة" : "StudyFlow — Student Planner", ar ? "مشروع جامعي" : "University Project", "2026", ar ? "تطبيق لتنظيم المهام والمواعيد الدراسية مع واجهة سهلة الاستخدام.\nReact · TypeScript · اختبارات آلية" : "Built an accessible planner for academic tasks and deadlines.\nReact · TypeScript · Automated testing", "https://github.com/ghada-ahmed/studyflow"), entry("projects-2", ar ? "تحليل بيانات المبيعات" : "Sales Analytics Dashboard", "", "2025", ar ? "حللت بيانات المبيعات وقدمت تقارير تفاعلية باستخدام Python." : "Analyzed sales trends and presented interactive insights using Python.", "https://github.com/ghada-ahmed/sales-analytics")],
    certifications: [entry("certifications-1", "Google UX Design", "Coursera", "2026"), entry("certifications-2", "Python for Everybody", "University of Michigan", "2025")],
    achievements: [entry("achievements-1", ar ? "المركز الثاني في هاكاثون الجامعة" : "University Hackathon — 2nd Place", "", "2026", ar ? "حل تقني لدعم وصول الطلاب إلى الخدمات الجامعية." : "Recognized for an inclusive campus services prototype.")],
    coursework: [entry("coursework-1", ar ? "الخوارزميات · قواعد البيانات · تعلم الآلة · هندسة البرمجيات" : "Algorithms · Database Systems · Machine Learning · Software Engineering")],
    languages: [entry("languages-1", ar ? "العربية" : "Arabic", "", "", ar ? "اللغة الأم" : "Native"), entry("languages-2", ar ? "الإنجليزية" : "English", "", "", ar ? "متقدم — C1" : "Professional — C1")],
    additional: [entry("additional-1", ar ? "التطوع والاهتمامات" : "Volunteering & Interests", "", "", ar ? "الإرشاد الطلابي · المصادر المفتوحة · التصميم الشامل" : "Peer mentoring · Open source · Inclusive design")],
  };
  return { version: 1, language, personal: { name: sample ? ar ? "غادة أحمد" : "Ghada Ahmed" : "", role: sample ? ar ? "طالبة علوم حاسب" : "Computer Science Student" : "", email: sample ? "ghada.ahmed@example.com" : "", phone: sample ? "+966 50 123 4567" : "", location: sample ? ar ? "الرياض، المملكة العربية السعودية" : "Riyadh, Saudi Arabia" : "", website: "", github: sample ? "https://github.com/ghada-ahmed" : "", linkedin: "", photo: "" }, sections: sectionIds.map(id => ({ id, visible: true, entries: sample ? content[id] : [] })) };
}
export type CvState = { data: CvData; templateId: string; photoHidden: Record<string, boolean>; sample: boolean };
export function selectTemplate(state: CvState, templateId: string): CvState {
  return cvTemplates.some(t => t.id === templateId) ? { ...state, templateId } : state;
}
export function moveItem<T>(items: T[], index: number, delta: number): T[] {
  const next = [...items]; const item = next[index]; const target = index + delta;
  if (item === undefined || target < 0 || target >= next.length) return items;
  next.splice(index, 1); next.splice(target, 0, item); return next;
}
export function safeCvUrl(value: string): string | undefined {
  if (!value.trim()) return undefined;
  try { const url = new URL(value); return ["https:", "http:"].includes(url.protocol) ? url.href : undefined; } catch { return undefined; }
}
export function validatePersonal(personal: CvData["personal"], language: CvLanguage): string[] {
  const errors: string[] = []; const ar = language === "ar";
  if (!personal.name.trim()) errors.push(ar ? "أضف الاسم الكامل قبل الطباعة." : "Add your full name before printing.");
  if (personal.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email)) errors.push(ar ? "أدخل بريداً إلكترونياً صالحاً." : "Enter a valid email address.");
  for (const key of ["website", "github", "linkedin"] as const) if (personal[key] && !safeCvUrl(personal[key])) errors.push(ar ? "يجب أن تبدأ الروابط بـ https:// أو http://." : "Links must start with https:// or http://.");
  return [...new Set(errors)];
}
export function packCvBlocks<T>(blocks: { item: T; height: number }[], capacity: number): T[][] {
  const pages: T[][] = []; let current: T[] = []; let used = 0;
  for (const block of blocks) {
    if (current.length && used + block.height > capacity) { pages.push(current); current = []; used = 0; }
    current.push(block.item); used += block.height;
  }
  if (current.length) pages.push(current);
  return pages.length ? pages : [[]];
}
export function parseCvState(raw: string): CvState | null {
  try {
    const state = JSON.parse(raw) as CvState;
    if (state.data?.version !== 1 || !["en", "ar"].includes(state.data.language) || !cvTemplates.some(t => t.id === state.templateId) || !state.data.personal || !Array.isArray(state.data.sections)) return null;
    const fields = ["name", "role", "email", "phone", "location", "website", "github", "linkedin", "photo"];
    if (!fields.every(key => typeof (state.data.personal as unknown as Record<string, unknown>)[key] === "string")) return null;
    if (state.data.sections.length !== sectionIds.length || new Set(state.data.sections.map(s => s.id)).size !== sectionIds.length) return null;
    if (!state.data.sections.every(s => sectionIds.includes(s.id) && typeof s.visible === "boolean" && Array.isArray(s.entries) && s.entries.every(e => [e.id, e.title, e.organization, e.dates, e.detail, e.url].every(v => typeof v === "string")))) return null;
    return { ...state, photoHidden: state.photoHidden ?? {}, sample: state.sample === true };
  } catch { return null; }
}/** How complete a CV is: share of key checks passed (0–100) plus the checks still missing. */
export const cvChecks = ["name", "role", "email", "phone", "summary", "experience", "education", "skills"] as const;
export type CvCheck = (typeof cvChecks)[number];
export function cvCompleteness(data: CvData): { score: number; missing: CvCheck[] } {
  const has = (id: CvSectionId) => data.sections.some((s) => s.id === id && s.visible && s.entries.some((e) => (e.title + e.detail).trim()));
  const ok: Record<CvCheck, boolean> = {
    name: !!data.personal.name.trim(), role: !!data.personal.role.trim(), email: !!data.personal.email.trim(), phone: !!data.personal.phone.trim(),
    summary: has("summary"), experience: has("experience"), education: has("education"), skills: has("skills"),
  };
  const missing = cvChecks.filter((c) => !ok[c]);
  return { score: Math.round(((cvChecks.length - missing.length) / cvChecks.length) * 100), missing };
}
