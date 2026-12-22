import { expect, type Page, test } from "@playwright/test";

const MESSAGE = "Hello, this is a test message that is long enough.";

async function fillForm(page: Page, email = "anna@example.com") {
  await page.getByLabel("Name", { exact: true }).fill("Anna Müller");
  await page.getByLabel("Email", { exact: true }).fill(email);
  await page.getByLabel("Message", { exact: true }).fill(MESSAGE);
}

const sendButton = (page: Page) => page.getByRole("button", { name: "Send message" });

/** Answers the form's requests with the given statuses in turn and records what was sent. */
async function mockApi(page: Page, ...statuses: number[]) {
  const sent: unknown[] = [];
  await page.route("**/api/contact", async (route) => {
    const status = statuses[sent.length] ?? 500;
    sent.push(route.request().postDataJSON());
    await route.fulfill({ status, json: { ok: status === 200 } });
  });
  return sent;
}

test("sends a message, confirms it and empties the form", async ({ page }) => {
  const sent = await mockApi(page, 200);
  await page.goto("/");
  await fillForm(page);
  await sendButton(page).click();

  await expect(page.getByText("I'll reply to anna@example.com")).toBeVisible();
  await expect(page.getByLabel("Message", { exact: true })).toHaveValue("");
  await expect(page.getByRole("button", { name: /You can write again in \d+s/ })).toBeDisabled();
  expect(sent).toEqual([
    { name: "Anna Müller", email: "anna@example.com", message: MESSAGE, subject: "" },
  ]);
});

test("keeps the text after a failure and allows a retry right away", async ({ page }) => {
  const sent = await mockApi(page, 502, 200);
  await page.goto("/");
  await fillForm(page);
  await sendButton(page).click();

  await expect(page.getByText("The message didn't go through")).toBeVisible();
  await expect(page.getByLabel("Message", { exact: true })).toHaveValue(MESSAGE);

  await sendButton(page).click();
  await expect(page.getByText("Message sent, thank you")).toBeVisible();
  expect(sent).toHaveLength(2);
});

test("blocks a mistyped email domain and fixes it with one click", async ({ page }) => {
  const sent = await mockApi(page, 200);
  await page.goto("/");
  await fillForm(page, "anna@gmial.com");
  await sendButton(page).click();

  await expect(page.getByText("This email domain looks mistyped")).toBeVisible();
  expect(sent).toHaveLength(0);

  await page.getByRole("button", { name: "Did you mean gmail.com?" }).click();
  await expect(page.getByLabel("Email", { exact: true })).toHaveValue("anna@gmail.com");
  await sendButton(page).click();
  await expect(page.getByText("I'll reply to anna@gmail.com")).toBeVisible();
});

test("completes an email domain with the keyboard", async ({ page }) => {
  await page.goto("/");
  const email = page.getByLabel("Email", { exact: true });
  await email.pressSequentially("anna@blu");
  await expect(page.getByRole("option", { name: "bluewin.ch" })).toBeVisible();
  await email.press("ArrowDown");
  await email.press("Enter");

  await expect(email).toHaveValue("anna@bluewin.ch");
});

test("asks for the missing fields instead of sending", async ({ page }) => {
  const sent = await mockApi(page, 200);
  await page.goto("/");
  await sendButton(page).click();

  await expect(page.getByText("Name is required")).toBeVisible();
  await expect(page.getByText("Email is required")).toBeVisible();
  await expect(page.getByText("Message is required")).toBeVisible();
  expect(sent).toHaveLength(0);
});
