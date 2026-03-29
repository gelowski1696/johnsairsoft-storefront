import { expect, test } from "@playwright/test";

test("pdp keeps purchase actions outside optional 3d media", async ({ page }) => {
  await page.goto("/products/umarex-glock-17-gen5-gbb");

  await expect(
    page.getByRole("heading", { name: /Umarex Glock 17 Gen5 GBB/i })
  ).toBeVisible();
  await expect(page.locator("link[rel='canonical']")).toHaveAttribute(
    "href",
    /\/products\/umarex-glock-17-gen5-gbb$/
  );
  await page.getByRole("button", { name: /3D preview/i }).click();
  await expect(page.getByRole("button", { name: /Load 3D viewer/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Add 1 to cart/i })).toBeVisible();
  await expect(page.getByRole("link", { name: /Buy now/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Shipping, pickup, and support/i })).toBeVisible();
  const scripts = await page
    .locator("script[type='application/ld+json']")
    .evaluateAll((nodes) => nodes.map((node) => node.textContent ?? ""));
  expect(scripts.some((script) => script.includes('"@type":"Product"'))).toBeTruthy();
});

test("flagship product exposes a dedicated 3d sample page", async ({ page }) => {
  await page.goto("/products/umarex-glock-17-gen5-gbb");

  await page.getByRole("link", { name: /View 3D sample page/i }).click();

  await expect(page).toHaveURL(/\/products\/umarex-glock-17-gen5-gbb\/3d-sample$/);
  await expect(
    page.getByRole("heading", { name: /Umarex Glock 17 Gen5 GBB interactive sample/i })
  ).toBeVisible();
  await expect(page.getByText(/360 drag view/i)).toBeVisible();
  await expect(page.getByRole("link", { name: /Back to product/i })).toBeVisible();
});

test("featured rifle 3d sample page resolves without viewer load errors", async ({
  page
}) => {
  const pageErrors: string[] = [];

  page.on("pageerror", (error) => {
    pageErrors.push(error.message);
  });

  await page.goto("/products/vfc-avalon-saber-aeg-rifle/3d-sample");

  await expect(
    page.getByRole("heading", { name: /VFC Avalon Saber AEG Rifle interactive sample/i })
  ).toBeVisible();
  await expect(page.getByText(/360 drag view/i)).toBeVisible();
  expect(pageErrors).toEqual([]);
});
