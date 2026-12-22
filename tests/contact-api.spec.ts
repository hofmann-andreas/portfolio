import { expect, test } from "@playwright/test";

const valid = {
  name: "Anna Müller",
  email: "anna@example.com",
  message: "Hello, this is a test message that is long enough.",
};

const invalid = {
  "a mistyped email domain": { ...valid, email: "anna@gmial.com" },
  "a too short message": { ...valid, message: "Hi" },
  "a missing name": { ...valid, name: "" },
};

for (const [reason, data] of Object.entries(invalid)) {
  test(`rejects ${reason}`, async ({ request, baseURL }) => {
    const response = await request.post("/api/contact", {
      data,
      headers: { origin: baseURL ?? "" },
    });
    expect(response.status()).toBe(400);
  });
}

test("rejects requests from other websites", async ({ request }) => {
  const response = await request.post("/api/contact", {
    data: valid,
    headers: { origin: "https://example.com" },
  });
  expect(response.status()).toBe(403);
});

test("accepts a valid message up to the missing mail password", async ({ request, baseURL }) => {
  const response = await request.post("/api/contact", {
    data: valid,
    headers: { origin: baseURL ?? "" },
  });
  expect(response.status()).toBe(503);
});
