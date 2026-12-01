import {
  allSkills,
  defaultProjectQuery,
  normalizeProject,
  parseTech,
  projectStats,
  queryProjects,
  sampleProjects,
  type Project,
} from "./projects";

const ids = (ps: Project[]) => ps.map((p) => p.id);

describe("project stats", () => {
  it("counts the sample projects like the reference: 12 all, 5 in progress, 4 completed, 2 featured, 6 team", () => {
    expect(projectStats(sampleProjects)).toEqual({ all: 12, inProgress: 5, completed: 4, featured: 2, team: 6 });
  });
});

describe("project tabs", () => {
  it("My Projects shows only personal projects", () => {
    const r = queryProjects(sampleProjects, { ...defaultProjectQuery, tab: "mine" });
    expect(r.every((p) => p.kind === "personal")).toBe(true);
    expect(r).toHaveLength(3);
  });
  it("Portfolio Ready shows only projects marked ready", () => {
    const r = queryProjects(sampleProjects, { ...defaultProjectQuery, tab: "portfolio" });
    expect(ids(r).sort()).toEqual(["p-cloud", "p-portfolio", "p-sales"]);
  });
});

describe("project filters and search", () => {
  it("filters by skill", () => {
    const r = queryProjects(sampleProjects, { ...defaultProjectQuery, skill: "Python" });
    expect(ids(r).sort()).toEqual(["p-recommender", "p-sales", "p-summarizer"]);
  });
  it("combines status and type filters", () => {
    const r = queryProjects(sampleProjects, { ...defaultProjectQuery, status: "Completed", category: "Web" });
    expect(ids(r)).toEqual(["p-cloud"]);
  });
  it("searches technologies and Arabic titles", () => {
    expect(ids(queryProjects(sampleProjects, { ...defaultProjectQuery, search: "firebase" })).sort()).toEqual(["p-chat", "p-health"]);
    expect(ids(queryProjects(sampleProjects, { ...defaultProjectQuery, search: "الحضور" }, "ar"))).toEqual(["p-attendance"]);
  });
  it("sorts newest first by default and by progress on request", () => {
    expect(queryProjects(sampleProjects, defaultProjectQuery)[0]?.id).toBe("p-attendance");
    const byProgress = queryProjects(sampleProjects, { ...defaultProjectQuery, sort: "progress" });
    expect(byProgress.at(-1)?.id).toBe("p-map");
  });
  it("lists each skill once", () => {
    const skills = allSkills(sampleProjects);
    expect(skills.filter((s) => s === "React")).toHaveLength(1);
  });
});

describe("normalizeProject", () => {
  const base = sampleProjects[0];
  if (!base) throw new Error("Required sample project is missing");
  it("completed means 100% and 100% means completed", () => {
    expect(normalizeProject({ ...base, status: "Completed", progress: 30 }).progress).toBe(100);
    expect(normalizeProject({ ...base, status: "In progress", progress: 100 }).status).toBe("Completed");
  });
  it("a personal project always has exactly 1 member", () => {
    expect(normalizeProject({ ...base, kind: "personal", members: 5 }).members).toBe(1);
  });
  it("parses comma-separated technologies (English and Arabic commas)", () => {
    expect(parseTech("React, Node.js ،Python, , React")).toEqual(["React", "Node.js", "Python"]);
  });
});
