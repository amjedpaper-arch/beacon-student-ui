import { canSubmit, isValidEvidenceRef, milestoneProgress, reviewOutcome, type Milestone } from "./project-evidence";

const ms = (done: boolean[]): Milestone[] => done.map((d, i) => ({ id: `m${i}`, title: { en: "x", ar: "س" }, done: d }));
const ev = [{ id: "e1", kind: "repo" as const, title: "Code", ref: "github.com/x/y" }];

describe("milestoneProgress", () => {
  it("is a rounded percentage", () => expect(milestoneProgress(ms([true, true, false, false, false, false]))).toBe(33));
  it("is 0 with no milestones", () => expect(milestoneProgress([])).toBe(0));
});

describe("canSubmit", () => {
  it("needs milestones and evidence", () => {
    expect(canSubmit({ milestones: [], evidence: ev, review: "draft" })).toEqual({ ok: false, reason: "no-milestones" });
    expect(canSubmit({ milestones: ms([true]), evidence: [], review: "draft" })).toEqual({ ok: false, reason: "no-evidence" });
    expect(canSubmit({ milestones: ms([true]), evidence: ev, review: "draft" })).toEqual({ ok: true });
  });
  it("blocks a project that is already submitted or approved but allows resubmitting after changes", () => {
    expect(canSubmit({ milestones: ms([true]), evidence: ev, review: "submitted" })).toEqual({ ok: false, reason: "already-submitted" });
    expect(canSubmit({ milestones: ms([true]), evidence: ev, review: "approved" })).toEqual({ ok: false, reason: "already-submitted" });
    expect(canSubmit({ milestones: ms([true]), evidence: ev, review: "changes" })).toEqual({ ok: true });
  });
});

describe("reviewOutcome / evidence ref", () => {
  it("approves only when every milestone is done", () => {
    expect(reviewOutcome(ms([true, true]))).toBe("approved");
    expect(reviewOutcome(ms([true, false]))).toBe("changes");
    expect(reviewOutcome([])).toBe("changes");
  });
  it("validates evidence references", () => {
    expect(isValidEvidenceRef("  ab ")).toBe(false);
    expect(isValidEvidenceRef("report.pdf")).toBe(true);
  });
});
