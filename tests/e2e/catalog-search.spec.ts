import { expect, test } from "@playwright/test";

test("collection page supports filtering and search page persists query", async ({
  page
}) => {
  await page.goto("/collections/airsoft-replicas?subcategory=GBB%20Pistols");

  await expect(
    page.getByRole("heading", { name: "Airsoft Replicas", exact: true })
  ).toBeVisible();
  await expect(page.getByText(/Showing 1-2 of 2 results/i)).toBeVisible();
  const collectionScripts = await page
    .locator("script[type='application/ld+json']")
    .evaluateAll((nodes) => nodes.map((node) => node.textContent ?? ""));
  expect(
    collectionScripts.some((script) => script.includes('"@type":"BreadcrumbList"'))
  ).toBeTruthy();

  await page.goto("/search?q=glock");

  await expect(page.getByRole("heading", { name: /Results for "glock"/i })).toBeVisible();
  await expect(
    page.getByRole("searchbox", { name: "Search the catalog" })
  ).toHaveValue("glock");
  await expect(page.locator("meta[name='robots']")).toHaveAttribute(
    "content",
    /noindex/
  );
});
