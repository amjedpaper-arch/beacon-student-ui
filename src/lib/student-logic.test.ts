import { averageMood, isValidEmail, levelProgress, profileCompletion } from "./student-logic";

const full = { name: "Ghada", email: "g@x.com", program: "CS", bio: "Hi", interests: ["ml"], goal: "ml-eng", photo: true };

describe("profileCompletion", () => {
  it("is 100 when every part is filled", () => expect(profileCompletion(full)).toBe(100));
  it("drops by one seventh per missing part", () => expect(profileCompletion({ ...full, bio: " ", photo: false })).toBe(71));
  it("is 0 for an empty profile", () => expect(profileCompletion({ name: "", email: "", program: "", bio: "", interests: [], goal: "", photo: false })).toBe(0));
});

describe("isValidEmail", () => {
  it("accepts a normal address", () => expect(isValidEmail("a@b.co")).toBe(true));
  it("rejects a missing domain", () => expect(isValidEmail("a@b")).toBe(false));
});

describe("levelProgress", () => {
  it("2480 points toward 3000 is 48%", () => expect(levelProgress(2480, 3000)).toBe(48));
  it("2500 toward 3000 is halfway", () => expect(levelProgress(2500, 3000)).toBe(50));
});

describe("averageMood", () => {
  it("averages to one decimal", () => expect(averageMood([4, 3, 2, 3, 4, 5, 4])).toBe(3.6));
  it("is 0 with no check-ins", () => expect(averageMood([])).toBe(0));
});

import { assistantTopic } from "./student-logic";
describe("wellbeing assistant topics", () => {
  it("sends crisis messages to human support first", () => {
    expect(assistantTopic("I'm stressed and want to hurt myself")).toBe("crisis");
    expect(assistantTopic("أفكر في الانتحار")).toBe("crisis");
  });
  it("matches exam stress", () => expect(assistantTopic("I'm anxious about my exam")).toBe("stress"));
  it("falls back to general", () => expect(assistantTopic("hello")).toBe("general"));
});
