/** Project milestones, evidence and review states — pure types + rules (no data, no UI). */

export type EvidenceKind = "repo" | "demo" | "report" | "screenshot" | "slides";
export type ReviewState = "draft" | "submitted" | "approved" | "changes";

export type Milestone = { id: string; title: { en: string; ar: string }; done: boolean };
export type Evidence = { id: string; kind: EvidenceKind; title: string; /** link or file name shown as-is; nothing is uploaded */ ref: string };
export type ReviewFeedback = { by: { en: string; ar: string }; note: { en: string; ar: string } };
export type ProjectEvidence = { milestones: Milestone[]; evidence: Evidence[]; review: ReviewState; feedback?: ReviewFeedback };

export const EVIDENCE_KINDS: EvidenceKind[] = ["repo", "demo", "report", "screenshot", "slides"];

export const milestoneProgress = (ms: Milestone[]): number => (ms.length === 0 ? 0 : Math.round((ms.filter((m) => m.done).length / ms.length) * 100));

export type SubmitCheck = { ok: true } | { ok: false; reason: "no-evidence" | "no-milestones" | "already-submitted" };

/** What must be true before a project can be sent for review. */
export function canSubmit(p: Pick<ProjectEvidence, "milestones" | "evidence" | "review">): SubmitCheck {
  if (p.review === "submitted" || p.review === "approved") return { ok: false, reason: "already-submitted" };
  if (p.milestones.length === 0) return { ok: false, reason: "no-milestones" };
  if (p.evidence.length === 0) return { ok: false, reason: "no-evidence" };
  return { ok: true };
}

/** Deterministic outcome of the simulated review: complete work is approved, otherwise changes are requested. */
export const reviewOutcome = (ms: Milestone[]): "approved" | "changes" => (ms.length > 0 && ms.every((m) => m.done) ? "approved" : "changes");

export const isValidEvidenceRef = (ref: string): boolean => ref.trim().length >= 3 && ref.trim().length <= 200;
