import { noteText, noteTone, queryNotes, sampleNotes, type Note } from "./notes";

const now = new Date("2026-09-10T12:00:00");
const base: Note = {
  id: "x",
  title: "Note",
  content: "",
  category: "study",
  createdAt: "2026-09-01T09:00:00",
  updatedAt: "2026-09-01T09:00:00",
};

describe("private notes", () => {
  it("category pills show only notes of that category", () => {
    const notes = [
      { ...base, id: "s", category: "study" as const },
      { ...base, id: "l", category: "lecture" as const },
      { ...base, id: "p", category: "personal" as const },
    ];
    expect(queryNotes(notes, { filter: "lecture", now }).map((n) => n.id)).toEqual(["l"]);
    expect(queryNotes(notes, { filter: "all", now })).toHaveLength(3);
  });

  it("search matches every word in the title or content", () => {
    const notes = [
      { ...base, id: "a", title: "Graph theory", content: "shortest path" },
      { ...base, id: "b", title: "Graph colouring", content: "greedy" },
    ];
    expect(queryNotes(notes, { filter: "all", search: "graph path", now }).map((n) => n.id)).toEqual(["a"]);
  });

  it("search finds sample notes by their Arabic wording", () => {
    expect(queryNotes(sampleNotes, { filter: "all", search: "تعقيد", now }).map((n) => n.id)).toEqual(["algorithm-complexity"]);
  });

  it("default sort is last updated first, with pinned notes on top", () => {
    const notes = [
      { ...base, id: "old-pinned", pinned: true, updatedAt: "2026-08-01T09:00:00" },
      { ...base, id: "newest", updatedAt: "2026-09-09T09:00:00" },
      { ...base, id: "middle", updatedAt: "2026-09-05T09:00:00" },
    ];
    expect(queryNotes(notes, { filter: "all", now }).map((n) => n.id)).toEqual(["old-pinned", "newest", "middle"]);
  });

  it("date range keeps only notes updated within the last 7 days", () => {
    const notes = [
      { ...base, id: "6d", updatedAt: "2026-09-04T13:00:00" },
      { ...base, id: "8d", updatedAt: "2026-09-02T11:00:00" },
    ];
    expect(queryNotes(notes, { filter: "all", range: "7d", now }).map((n) => n.id)).toEqual(["6d"]);
  });

  it("untouched sample notes switch to Arabic; edited ones keep the user's text", () => {
    const sample = sampleNotes.find((n) => n.id === "personal-growth");
    if (!sample) throw new Error("Required sample note is missing");
    expect(noteText(sample, "ar").title).toBe("التطوير الشخصي");
    expect(noteText({ ...sample, title: "My plan" }, "ar").title).toBe("My plan");
  });

  it("icon colour follows the category unless the note sets its own", () => {
    expect(noteTone({ category: "lecture" })).toBe("green");
    expect(noteTone({ category: "study", tone: "blue" })).toBe("blue");
  });

  it("archived notes are hidden by default and shown only in the archived view", () => {
    const notes = [{ ...base, id: "a" }, { ...base, id: "z", archived: true }];
    expect(queryNotes(notes, { filter: "all", now }).map((n) => n.id)).toEqual(["a"]);
    expect(queryNotes(notes, { filter: "all", archived: true, now }).map((n) => n.id)).toEqual(["z"]);
  });
});
