import { useCallback, useEffect, useState } from "react";
import { createCv, moveItem, parseCvState, selectTemplate, type CvData, type CvEntry, type CvLanguage, type CvSectionId, type CvState } from "@/lib/cv";
import { activeResume, addResume, blankState, duplicateResume, initialLibrary, makeResume, parseLibrary, removeResume, renameResume, setActive, updateActive, type CvLibrary } from "@/lib/cv-library";

const LEGACY_KEY = "beacon.cv-builder.v1";
const STORAGE_KEY = "beacon.cv-builder.library.v1";
const uid = () => `e-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

/** All CVs are kept in this browser only, like the rest of the dashboard. */
export function useCv() {
  const [library, setLibrary] = useState<CvLibrary>(() => initialLibrary());
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    let lib = raw ? parseLibrary(raw) : null;
    if (!lib) {
      const legacy = window.localStorage.getItem(LEGACY_KEY);
      lib = initialLibrary(legacy ? parseCvState(legacy) : null);
    }
    setLibrary(lib);
    setLoaded(true);
  }, []);
  useEffect(() => {
    if (loaded) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
  }, [library, loaded]);

  const setState = useCallback((fn: (s: CvState) => CvState) => setLibrary((l) => updateActive(l, fn)), []);
  const setData = useCallback((fn: (d: CvData) => CvData) => setState((s) => ({ ...s, data: fn(s.data) })), [setState]);
  const mapSection = (id: CvSectionId, fn: (entries: CvEntry[]) => CvEntry[]) =>
    setData((d) => ({ ...d, sections: d.sections.map((s) => (s.id === id ? { ...s, entries: fn(s.entries) } : s)) }));
  const active = activeResume(library);

  return {
    state: active.state,
    active,
    library,
    loaded,
    createResume: (title: string, templateId?: string) => setLibrary((l) => addResume(l, makeResume(blankState(templateId), title))),
    duplicateResume: (id: string, copyLabel: string) => setLibrary((l) => duplicateResume(l, id, copyLabel)),
    removeResume: (id: string) => setLibrary((l) => removeResume(l, id)),
    renameResume: (id: string, title: string) => setLibrary((l) => renameResume(l, id, title)),
    openResume: (id: string) => setLibrary((l) => setActive(l, id)),
    setTemplate: (id: string) => setState((s) => selectTemplate(s, id)),
    togglePhoto: () => setState((s) => ({ ...s, photoHidden: { ...s.photoHidden, [s.templateId]: !s.photoHidden[s.templateId] } })),
    setPersonal: (key: keyof CvData["personal"], value: string) => setData((d) => ({ ...d, personal: { ...d.personal, [key]: value } })),
    setLanguage: (language: CvLanguage) => setData((d) => ({ ...d, language })),
    toggleSection: (id: CvSectionId) => setData((d) => ({ ...d, sections: d.sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)) })),
    moveSection: (index: number, delta: number) => setData((d) => ({ ...d, sections: moveItem(d.sections, index, delta) })),
    addEntry: (id: CvSectionId) => mapSection(id, (e) => [...e, { id: uid(), title: "", organization: "", dates: "", detail: "", url: "" }]),
    updateEntry: (id: CvSectionId, entryId: string, patch: Partial<CvEntry>) => mapSection(id, (e) => e.map((x) => (x.id === entryId ? { ...x, ...patch } : x))),
    removeEntry: (id: CvSectionId, entryId: string) => mapSection(id, (e) => e.filter((x) => x.id !== entryId)),
    moveEntry: (id: CvSectionId, index: number, delta: number) => mapSection(id, (e) => moveItem(e, index, delta)),
    loadSample: (language: CvLanguage) => setState((s) => ({ ...s, data: createCv(language), sample: true })),
    clearAll: () => setState((s) => ({ ...s, data: createCv(s.data.language, false), sample: false })),
  };
}
