import { expect, test } from "@playwright/test";

const SECTIONS = ["about", "experience", "stack", "projects", "contact"];

test("nothing is wider than the screen", async ({ page }) => {
  await page.goto("/");
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth
  );
  expect(overflow).toBe(0);
});

test("closing the extra projects keeps the button in place", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /^Show \d more projects$/ }).click();
  await expect(page.getByRole("heading", { name: "Air Quality Sensor" })).toBeVisible();

  const close = page.getByRole("button", { name: "Show fewer projects" });
  // A trial click waits until the unfolding cards have stopped pushing the button down.
  await close.click({ trial: true });
  await close.evaluate((el) => el.scrollIntoView({ block: "center", behavior: "instant" }));
  const before = await close.boundingBox();
  await close.click();
  const after = await page.getByRole("button", { name: /^Show \d more projects$/ }).boundingBox();

  expect(Math.abs((after?.y ?? 0) - (before?.y ?? 0))).toBeLessThan(2);
});

test.describe("without scripts", () => {
  test.use({ javaScriptEnabled: false });

  test("every section still shows up", async ({ page }) => {
    await page.goto("/");
    for (const id of SECTIONS) {
      const heading = page.locator(`#${id}`).getByRole("heading").first();
      await heading.scrollIntoViewIfNeeded();
      await expect(heading).toBeVisible();
    }
  });
});
