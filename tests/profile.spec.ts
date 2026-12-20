import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("profile and keyboard navigation", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(
    "Roshan Bhadauriya",
  );
  await expect(page.getByRole("listitem")).toHaveCount(3);
  await expect(page.getByText("Software Developer at Newral")).toBeVisible();
  await expect(page.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/roshanbhadauriya",
  );
  await expect(
    page.getByRole("link", { name: "View portfolio" }),
  ).toHaveAttribute("href", "https://www.roshhan.xyz/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Switch to Dark mode" }),
  ).toBeFocused();
  await page.keyboard.press("Tab");
  const slider = page.getByRole("slider");
  await slider.focus();
  await slider.press("End");
  await expect(page.getByRole("status")).toContainText("finish together");
  await slider.press("Home");
  await expect(page.getByRole("status")).toContainText("skips 150");
  await slider.press("ArrowRight");
  await expect(page.getByRole("status")).toContainText("skips 135");
  expect(errors).toEqual([]);
});

test("theme, reload and contrast", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("slider").press("ArrowRight");
  for (const theme of ["light", "dark"]) {
    await page
      .getByRole("button", {
        name: new RegExp("Switch to " + theme + " mode", "i"),
      })
      .click();
    await expect(page.getByRole("slider")).toHaveValue("25");
    await page.reload();
    await expect(page.locator("html")).toHaveClass(new RegExp(theme));
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: "test-results/profile-" + theme + ".png" });
    const { violations } = await new AxeBuilder({ page }).analyze();
    expect
      .soft(violations.map((v) => [v.id, v.nodes.map((n) => n.failureSummary)]))
      .toEqual([]);
    await page.getByRole("slider").press("ArrowRight");
  }
});

test("responsive, animation demo", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  for (const [width, height] of [
    [320, 568],
    [375, 667],
    [390, 844],
    [768, 1024],
    [844, 390],
    [1366, 768],
    [1440, 900],
  ]) {
    await page.setViewportSize({ width, height });
    await page.getByRole("slider").press("End");
    await page.getByRole("slider").press("Home");
    for (let i = 0; i < 3; i++)
      await page.getByRole("slider").press("ArrowRight");
    await page.evaluate(() => scrollTo(0, 0));
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    if ([320, 390, 1440].includes(width)) {
      await page.waitForTimeout(300);
      await page.screenshot({
        path: "test-results/profile-" + width + ".png",
        fullPage: true,
      });
    }
  }
});

test("touch, rapid input and unavailable storage", async ({ browser }) => {
  const page = await browser.newPage({
    hasTouch: true,
    viewport: { width: 390, height: 844 },
    colorScheme: "light",
  });
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("Storage unavailable");
      },
    });
  });
  await page.goto("http://127.0.0.1:3142/");
  await page.getByRole("button", { name: /Switch/ }).tap();
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.getByRole("slider").tap();
  await expect(page.getByRole("slider")).toHaveValue("35");
  await page.getByText("How the model works").tap();
  await expect(page.getByText(/Both balls follow/)).toBeVisible();
  await page.close();
});

test("identity readable without scripts", async ({ browser, baseURL }) => {
  const page = await browser.newPage({ javaScriptEnabled: false, baseURL });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByText("Full Stack Developer")).toBeVisible();
  await expect(page.getByRole("list")).toContainText("React");
  await page.close();
});

test("full resume skills expand on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.goto("/");
  await expect(page.getByText(/Synappses/)).toHaveCount(0);
  await page.getByText("View all 42 skills").click();
  await expect(page.locator("details[open] li")).toHaveCount(42);
  await expect(page.getByText("Widevine DRM")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
  await page.getByText("Hide full skills list").click();
  await expect(page.getByRole("listitem")).toHaveCount(3);
});

test("keyboard shortcuts and text controls", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Shift+d");
  await expect(page.locator("html")).toHaveClass(/dark/);
  await page.keyboard.press("Shift+s");
  await expect(page.getByText("Widevine DRM")).toBeVisible();
  await page.keyboard.press("Shift+s");
  await page.keyboard.press("Shift+f");
  await expect(page.getByRole("slider")).toBeFocused();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("slider")).toHaveValue("25");
  await page.keyboard.press("Shift+r");
  await expect(page.getByRole("button", { name: "Replay" })).toBeFocused();
  await expect(page.locator("button svg, a svg, summary svg")).toHaveCount(0);
});
