import { applyDoneTopics, courseProgress, sanitizeDoneTopics } from "./course-progress";
import { courseById, courses } from "./student-demo";

describe("course progress", () => {
  const algo = courseById("cs410")!;
  const db = courseById("cs340")!;

  it("keeps the fixture baseline until a topic is finished", () => {
    expect(courseProgress(algo, [])).toBe(71);
    expect(courseProgress(db, [])).toBe(34);
  });
  it("moves toward 100% as topics are completed and reaches it", () => {
    expect(courseProgress(db, ["d2"])).toBe(56);
    expect(courseProgress(db, ["d2", "d3", "d4"])).toBe(100);
    expect(courseProgress(db, ["d2"])).toBeGreaterThan(courseProgress(db, []));
  });
  it("only enrolled courses change; completed and catalog courses keep their value", () => {
    expect(courseProgress(courseById("rm210")!, ["r1"])).toBe(100);
    expect(courseProgress(courseById("cs460")!, ["n1"])).toBe(0);
  });
  it("finishing a topic unlocks the next one as current", () => {
    const t = applyDoneTopics(db.topics, ["d2"]);
    expect(t.map((x) => x.status)).toEqual(["done", "done", "current", "locked"]);
    expect(db.topics.map((x) => x.status)).toEqual(["done", "current", "todo", "locked"]);
  });
  it("sanitize keeps only known, open, unique topic ids", () => {
    expect(sanitizeDoneTopics(["d2", "d2", "d1", "n1", "zzz", 4], courses)).toEqual(["d2"]);
    expect(sanitizeDoneTopics("x", courses)).toEqual([]);
  });
});
