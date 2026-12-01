import { createCv, cvCompleteness } from "./cv";

describe("cvCompleteness", () => {
  it("scores the full sample CV at 100", () => {
    expect(cvCompleteness(createCv("en")).score).toBe(100);
  });
  it("scores an empty CV at 0 with all 8 checks missing", () => {
    const r = cvCompleteness(createCv("en", false));
    expect(r.score).toBe(0);
    expect(r.missing).toHaveLength(8);
  });
  it("ignores hidden sections", () => {
    const d = createCv("en");
    d.sections = d.sections.map((s) => (s.id === "skills" ? { ...s, visible: false } : s));
    expect(cvCompleteness(d)).toEqual({ score: 88, missing: ["skills"] });
  });
});
