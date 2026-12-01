import { test, expect } from "@playwright/test";

const pages = ["/", "/academic-tasks", "/skills", "/career", "/achievements", "/wellbeing", "/support", "/planner", "/cv-builder"];

for (const path of pages) {
  test(`renders ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto(path);
    await expect(page.locator("h1").first()).toBeVisible();
    expect(errors).toEqual([]);
  });
}

test("Arabic cookie renders RTL on first paint", async ({ page, context }) => {
  await context.addCookies([{ name: "beacon.locale", value: "ar", url: "http://localhost:3000" }]);
  await page.goto("/skills");
  await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
});
