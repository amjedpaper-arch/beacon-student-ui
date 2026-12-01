import { useCallback, useMemo } from "react";
import { usePersistentState } from "@/lib/persist";
import { challenges as seedChallenges, courses as seedCourses, gamify, roles, skills as seedSkills, type Challenge } from "@/lib/student-demo";
import { EMPTY_DONE_TOPICS, courseProgress, sanitizeDoneTopics } from "@/lib/course-progress";
import {
  DEFAULT_CAREER_PREFS,
  EMPTY_CHALLENGE_PROGRESS,
  EMPTY_SKILL_LEVELS,
  applyChallengeProgress,
  applySkillLevels,
  diffChallengeProgress,
  earnedPoints,
  sanitizeCareerPrefs,
  sanitizeChallengeProgress,
  sanitizeSkillLevels,
  type CareerPrefs,
} from "@/lib/student-persist";

/** Student pages keep progress in this browser until a backend is connected. */
const KEYS = {
  skills: "beacon.skills.v1",
  challenges: "beacon.challenges.v1",
  career: "beacon.career.v1",
  topics: "beacon.course-topics.v1",
} as const;

const roleIds = roles.map((r) => r.id);
const sanitizeCareer = (v: unknown) => sanitizeCareerPrefs(v, roleIds);

export function useSkills() {
  const [levels, setLevels] = usePersistentState(KEYS.skills, EMPTY_SKILL_LEVELS, sanitizeSkillLevels);
  const skills = useMemo(() => applySkillLevels(seedSkills, levels), [levels]);
  const setLevel = useCallback((id: string, level: number) => setLevels((l) => ({ ...l, [id]: level })), [setLevels]);
  return { skills, setLevel };
}

export function useChallenges() {
  const [saved, setSaved] = usePersistentState(KEYS.challenges, EMPTY_CHALLENGE_PROGRESS, sanitizeChallengeProgress);
  const list = useMemo(() => applyChallengeProgress(seedChallenges, saved), [saved]);
  const points = useMemo(() => earnedPoints(gamify.points, seedChallenges, list), [list]);
  const replace = useCallback(
    (c: Challenge) => setSaved(diffChallengeProgress(seedChallenges, list.map((x) => (x.id === c.id ? c : x)))),
    [list, setSaved],
  );
  return { list, points, replace };
}

export function useCareerPrefs() {
  const [prefs, setPrefs] = usePersistentState<CareerPrefs>(KEYS.career, DEFAULT_CAREER_PREFS, sanitizeCareer);
  const patch = useCallback((p: Partial<CareerPrefs>) => setPrefs((c) => ({ ...c, ...p })), [setPrefs]);
  return { prefs, patch };
}

const sanitizeTopics = (v: unknown) => sanitizeDoneTopics(v, seedCourses);

/** Topics the student finished in this demo (browser-only). Courses, course detail and the dashboard all read it. */
export function useCourseProgress() {
  const [done, setDone] = usePersistentState(KEYS.topics, EMPTY_DONE_TOPICS, sanitizeTopics);
  const complete = useCallback((topicId: string) => setDone((d) => (d.includes(topicId) ? d : [...d, topicId])), [setDone]);
  const progressOf = useCallback((courseId: string) => {
    const c = seedCourses.find((x) => x.id === courseId);
    return c ? courseProgress(c, done) : 0;
  }, [done]);
  return { done, complete, progressOf };
}
