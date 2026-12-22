import { expect, test } from "@playwright/test";

test("the menu links to the resume in a new tab", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) await page.getByRole("button", { name: "Open navigation menu" }).click();

  const link = page.getByRole("link", { name: "Resume" });
  await expect(link).toBeVisible();
  await expect(link).toHaveAttribute("href", "/resume.pdf");
  await expect(link).toHaveAttribute("target", "_blank");
});

test("the resume opens in the browser and saves under a full name", async ({ request }) => {
  const response = await request.get("/resume.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("application/pdf");
  expect(response.headers()["content-disposition"]).toBe(
    'inline; filename="resume-hofmann-andreas.pdf"'
  );
});

test("the old resume address still works", async ({ request }) => {
  const response = await request.get("/next-assets/pdf/resume-hofmann-andreas.pdf", {
    maxRedirects: 0,
  });
  expect(response.status()).toBe(308);
  expect(response.headers()["location"]).toBe("/resume.pdf");
});
