import { advancePath, modulesDone, pathStatus, queryPaths, samplePaths, sampleProgress } from "./paths";

const ids = (r: { id: string }[]) => r.map((p) => p.id);
const ai = samplePaths.find((p) => p.id === "ai-ml");
const cloud = samplePaths.find((p) => p.id === "cloud");

if (!ai || !cloud) throw new Error("Required sample paths are missing");

describe("path status", () => {
  it("0% is not started, 100% is completed, anything between is in progress", () => {
    expect(pathStatus(0)).toBe("notStarted");
    expect(pathStatus(35)).toBe("inProgress");
    expect(pathStatus(100)).toBe("completed");
  });
});

describe("path tabs and search", () => {
  it("In Progress shows AI/ML, Web Development and Cloud Computing", () => {
    expect(ids(queryPaths(samplePaths, sampleProgress, "inProgress", ""))).toEqual(["ai-ml", "web-dev", "cloud"]);
  });
  it("Completed shows only Data Science", () => {
    expect(ids(queryPaths(samplePaths, sampleProgress, "completed", ""))).toEqual(["data-science"]);
  });
  it("level tabs filter by level", () => {
    expect(ids(queryPaths(samplePaths, sampleProgress, "Beginner", ""))).toEqual(["cloud", "mobile"]);
  });
  it("Recommended leaves out finished paths", () => {
    const r = ids(queryPaths(samplePaths, { ...sampleProgress, "web-dev": 100 }, "recommended", ""));
    expect(r).not.toContain("web-dev");
    expect(r).toContain("cybersecurity");
  });
  it("search matches English and Arabic text", () => {
    expect(ids(queryPaths(samplePaths, sampleProgress, "all", "security"))).toEqual(["cybersecurity"]);
    expect(ids(queryPaths(samplePaths, sampleProgress, "all", "السحابية"))).toEqual(["cloud"]);
  });
});

describe("advancing a path", () => {
  it("Start / Continue finishes the next whole module", () => {
    expect(modulesDone(ai, 60)).toBe(4);
    expect(advancePath(ai, 60)).toBe(63); // 5 of 8 modules
    expect(advancePath(cloud, 0)).toBe(20); // 1 of 5 modules
  });
  it("the last module completes the path at 100%", () => {
    expect(advancePath(cloud, 80)).toBe(100);
    expect(advancePath(cloud, 100)).toBe(100);
  });
});
