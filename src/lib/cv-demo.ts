import { createCv } from "./cv";
import type { Localized } from "./i18n";

/** Sample content for the CV Builder design screens. Not saved anywhere. */
export const sampleCv = { en: createCv("en"), ar: createCv("ar") };

export const cvTips: { title: Localized; body: Localized }[] = [
  { title: { en: "Lead with impact", ar: "ابدأ بالأثر" }, body: { en: "Start each bullet with a strong verb and a result — “Cut load time by 40%”.", ar: "ابدأ كل نقطة بفعل قوي ونتيجة — «خفّضت وقت التحميل 40٪»." } },
  { title: { en: "Keep it to one page", ar: "صفحة واحدة تكفي" }, body: { en: "Students rarely need more than one A4 page. Hide sections that don't help this role.", ar: "نادراً ما يحتاج الطالب أكثر من صفحة A4. أخفِ الأقسام غير المفيدة لهذه الوظيفة." } },
  { title: { en: "Tailor every version", ar: "خصّص كل نسخة" }, body: { en: "Duplicate your CV per application and reorder sections to match the posting.", ar: "انسخ سيرتك لكل طلب وأعد ترتيب الأقسام بما يناسب الإعلان." } },
];
