import { expect, test } from "@playwright/test";

test("homepage exposes primary storefront navigation", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle(/John's Airsoft/i);
  await expect(page.locator("link[rel='canonical']")).toHaveAttribute(
    "href",
    /http:\/\/localhost:3000\/?$/
  );
  await expect(
    page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "Airsoft Replicas", exact: true })
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Visit stores/i })).toBeVisible();
  await expect(
    page.getByRole("button", { name: /Open interactive preview/i })
  ).toBeVisible();
  await expect(page.getByRole("heading", { name: /FAQ and reassurance/i })).toBeVisible();
  const scripts = await page
    .locator("script[type='application/ld+json']")
    .evaluateAll((nodes) => nodes.map((node) => node.textContent ?? ""));
  expect(scripts.some((script) => script.includes('"@type":"Organization"'))).toBeTruthy();
});
