import { createCv, cvTemplates, moveItem, packCvBlocks, parseCvState, safeCvUrl, selectTemplate, type CvState } from "./cv";
describe("unified CV rules", () => {
  it("implements all eight uploaded template references", () => { expect(cvTemplates).toHaveLength(8); expect(new Set(cvTemplates.map(t => t.source)).size).toBe(8); });
  it("instant switching never resets or duplicates the complete CV data", () => {
    const data = createCv(); data.personal.name = "Student custom name"; data.personal.photo = "data:image/png;base64,photo";
    let state: CvState = { data, templateId: "ember", photoHidden: { ember: true }, sample: false };
    for (const t of cvTemplates) { state = selectTemplate(state, t.id); expect(state.data).toBe(data); expect(state.data.sections).toHaveLength(10); expect(state.data.personal.photo).toBe("data:image/png;base64,photo"); }
    expect(state.photoHidden["ember"]).toBe(true);
  });
  it("hiding a section retains all its entries", () => { const data = createCv(); const section = data.sections.find(s => s.id === "projects"); if (!section) throw new Error("missing projects"); const entries = section.entries; section.visible = false; expect(section.entries).toBe(entries); expect(section.entries).toHaveLength(2); });
  it("reorders items without losing them and guards boundary moves", () => { expect(moveItem(["a", "b", "c"], 1, -1)).toEqual(["b", "a", "c"]); expect(moveItem(["a", "b"], 0, -1)).toEqual(["a", "b"]); });
  it("provides real English and Arabic sample CVs and an empty CV", () => { expect(createCv("ar").personal.name).toBe("غادة أحمد"); expect(createCv("en").personal.name).toBe("Ghada Ahmed"); expect(createCv("en", false).sections.every(s => !s.entries.length)).toBe(true); });
  it("paginated A4 blocks preserve every item", () => { const pages = packCvBlocks([{ item: "a", height: 500 }, { item: "b", height: 500 }, { item: "c", height: 200 }], 900); expect(pages).toEqual([["a"], ["b", "c"]]); });
  it("rejects unsafe project links", () => { expect(safeCvUrl("javascript:alert(1)")).toBeUndefined(); expect(safeCvUrl("https://github.com/student/project")).toBe("https://github.com/student/project"); });
  it("round-trips complete saved CV data and rejects incomplete drafts", () => { const state: CvState = { data: createCv(), templateId: "technical", photoHidden: {}, sample: true }; expect(parseCvState(JSON.stringify(state))).toEqual(state); expect(parseCvState('{"data":{}}')).toBeNull(); });
});