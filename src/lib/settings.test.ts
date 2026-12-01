import { changedKeys, defaultSettings, isPhotoTooBig, parseSettings, regionLabel, resolveTheme, validateProfile } from "./settings";

describe("settings", () => {
  it("System theme follows the device; Light and Dark ignore it", () => {
    expect(resolveTheme("system", true)).toBe("dark");
    expect(resolveTheme("system", false)).toBe("light");
    expect(resolveTheme("light", true)).toBe("light");
    expect(resolveTheme("dark", false)).toBe("dark");
  });

  it("turning a notification off and back on leaves nothing to save", () => {
    const off = { ...defaultSettings, notifications: { ...defaultSettings.notifications, career: false } };
    expect(changedKeys(defaultSettings, off)).toEqual(["notifications"]);
    const back = { ...off, notifications: { ...off.notifications, career: true } };
    expect(changedKeys(defaultSettings, back)).toEqual([]);
  });

  it("profile needs a name and a valid email", () => {
    expect(validateProfile({ name: "  ", email: "ghada@psu.edu.ye" })).toEqual({ name: "settings.errName" });
    expect(validateProfile({ name: "Ghada", email: "ghada@" })).toEqual({ email: "settings.errEmail" });
    expect(validateProfile({ name: "Ghada Ahmed", email: "ghada@psu.edu.ye" })).toEqual({});
  });

  it("profile photos must be 1 MB or smaller", () => {
    expect(isPhotoTooBig(1024 * 1024)).toBe(false);
    expect(isPhotoTooBig(1024 * 1024 + 1)).toBe(true);
  });

  it("broken saved data falls back to the defaults", () => {
    expect(parseSettings("nope")).toEqual(defaultSettings);
    const s = parseSettings({ theme: "neon", region: "mars", notifications: { tasks: false }, email: "bad" });
    expect(s.theme).toBe("light");
    expect(s.region).toBe("ye");
    expect(s.email).toBe("ghada@psu.edu.ye");
    expect(s.notifications).toEqual({ course: true, tasks: false, career: true, announcements: true });
  });

  it("default region is Yemen, GMT +03:00", () => {
    expect(regionLabel(defaultSettings.region, "en")).toBe("Yemen (GMT +03:00)");
  });
});
