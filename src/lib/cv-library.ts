import { createCv, cvCompleteness, cvTemplates, parseCvState, type CvState } from "./cv";

/** Several CVs saved in this browser; one is "active" and opens in the editor. */
export type CvResume = { id: string; title: string; updated: string; state: CvState };
export type CvLibrary = { version: 1; activeId: string; resumes: CvResume[] };
export type ResumeStatus = "ready" | "review" | "draft";

export const newId = () => `cv-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
const now = () => new Date().toISOString();

export function resumeStatus(state: CvState): ResumeStatus {
  const { score } = cvCompleteness(state.data);
  return score === 100 ? "ready" : score >= 70 ? "review" : "draft";
}
export function makeResume(state: CvState, title: string, id = newId()): CvResume {
  return { id, title, updated: now(), state };
}
export function blankState(templateId = "ember"): CvState {
  const tpl = cvTemplates.find((t) => t.id === templateId) ?? cvTemplates[0]!;
  return { data: createCv(tpl.nativeLanguage, false), templateId: tpl.id, photoHidden: {}, sample: false };
}
export function initialLibrary(legacy?: CvState | null): CvLibrary {
  const first = makeResume(legacy ?? { data: createCv("en"), templateId: "ember", photoHidden: {}, sample: true }, legacy?.data.personal.role || "My CV");
  return { version: 1, activeId: first.id, resumes: [first] };
}
export function activeResume(lib: CvLibrary): CvResume {
  return lib.resumes.find((r) => r.id === lib.activeId) ?? lib.resumes[0]!;
}
export function updateActive(lib: CvLibrary, fn: (s: CvState) => CvState): CvLibrary {
  const id = activeResume(lib).id;
  return { ...lib, resumes: lib.resumes.map((r) => (r.id === id ? { ...r, state: fn(r.state), updated: now() } : r)) };
}
export function addResume(lib: CvLibrary, resume: CvResume): CvLibrary {
  return { ...lib, activeId: resume.id, resumes: [resume, ...lib.resumes] };
}
export function duplicateResume(lib: CvLibrary, id: string, copyLabel: string): CvLibrary {
  const src = lib.resumes.find((r) => r.id === id);
  if (!src) return lib;
  const copy = makeResume(structuredClone(src.state), `${src.title} (${copyLabel})`);
  const at = lib.resumes.indexOf(src);
  return { ...lib, resumes: [...lib.resumes.slice(0, at + 1), copy, ...lib.resumes.slice(at + 1)] };
}
/** Deletes a CV; the last remaining CV can't be deleted. */
export function removeResume(lib: CvLibrary, id: string): CvLibrary {
  if (lib.resumes.length <= 1) return lib;
  const resumes = lib.resumes.filter((r) => r.id !== id);
  return { ...lib, resumes, activeId: lib.activeId === id ? resumes[0]!.id : lib.activeId };
}
export function renameResume(lib: CvLibrary, id: string, title: string): CvLibrary {
  return { ...lib, resumes: lib.resumes.map((r) => (r.id === id ? { ...r, title } : r)) };
}
export function setActive(lib: CvLibrary, id: string): CvLibrary {
  return lib.resumes.some((r) => r.id === id) ? { ...lib, activeId: id } : lib;
}
export function parseLibrary(raw: string): CvLibrary | null {
  try {
    const lib = JSON.parse(raw) as CvLibrary;
    if (lib.version !== 1 || !Array.isArray(lib.resumes)) return null;
    const resumes: CvResume[] = [];
    for (const r of lib.resumes) {
      const state = typeof r?.id === "string" ? parseCvState(JSON.stringify(r.state)) : null;
      if (state) resumes.push({ id: r.id, title: typeof r.title === "string" ? r.title : "CV", updated: typeof r.updated === "string" ? r.updated : now(), state });
    }
    if (!resumes.length) return null;
    return { version: 1, activeId: resumes.some((r) => r.id === lib.activeId) ? lib.activeId : resumes[0]!.id, resumes };
  } catch { return null; }
}
