import { createCv } from "./cv";
import { addResume, blankState, duplicateResume, initialLibrary, makeResume, parseLibrary, removeResume, resumeStatus, updateActive } from "./cv-library";

describe("CV library", () => {
  it("adds a new CV and makes it active", () => {
    const lib = addResume(initialLibrary(), makeResume(blankState(), "New", "n1"));
    expect(lib.resumes).toHaveLength(2);
    expect(lib.activeId).toBe("n1");
  });
  it("edits only the active CV", () => {
    const lib = updateActive(addResume(initialLibrary(), makeResume(blankState(), "New", "n1")), (s) => ({ ...s, templateId: "slate" }));
    expect(lib.resumes.find((r) => r.id === "n1")!.state.templateId).toBe("slate");
    expect(lib.resumes.find((r) => r.id !== "n1")!.state.templateId).toBe("ember");
  });
  it("duplicates independently", () => {
    const base = initialLibrary();
    const lib = duplicateResume(base, base.resumes[0]!.id, "copy");
    lib.resumes[1]!.state.data.personal.name = "Other";
    expect(lib.resumes[0]!.state.data.personal.name).not.toBe("Other");
  });
  it("never deletes the last CV", () => {
    const lib = initialLibrary();
    expect(removeResume(lib, lib.resumes[0]!.id).resumes).toHaveLength(1);
  });
  it("round-trips through storage", () => {
    const lib = initialLibrary();
    expect(parseLibrary(JSON.stringify(lib))?.resumes[0]?.id).toBe(lib.resumes[0]!.id);
    expect(parseLibrary("{}")).toBeNull();
  });
  it("marks a full sample as ready and a blank CV as draft", () => {
    expect(resumeStatus({ data: createCv("en"), templateId: "ember", photoHidden: {}, sample: true })).toBe("ready");
    expect(resumeStatus(blankState())).toBe("draft");
  });
});
