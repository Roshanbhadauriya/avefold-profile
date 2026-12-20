import { test, expect } from "@playwright/test";
import { positions, point } from "../src/lib/animation";
test("movement follows the simulated frame clock", () => {
  for (let fps = 10; fps <= 60; fps += 5) {
    expect(positions(3, fps)).toEqual({ selected: 1, reference: 1 });
    const halfway = positions(1.5, fps).selected;
    expect(halfway).toBeLessThanOrEqual(0.5);
    expect(0.5 - halfway).toBeLessThan(1 / (3 * fps));
  }
  expect(positions(0.01, 20)).toEqual({ selected: 0, reference: 0 });
  expect(positions(0.04, 20)).toEqual({ selected: 0, reference: 2 / 180 });
  expect(positions(0.05, 20)).toEqual({ selected: 1 / 60, reference: 3 / 180 });
  expect(point(1 / 6).y).toBe(16);
  expect(point(1).y).toBe(66);
});
test("reduced motion waits for explicit replay", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.getByText("100%", { exact: true })).toHaveCount(2);
  await page.getByRole("button", { name: "Replay" }).click();
  await expect(page.getByText("100%", { exact: true })).toHaveCount(0);
  await expect(page.getByText("100%", { exact: true })).toHaveCount(2);
});
