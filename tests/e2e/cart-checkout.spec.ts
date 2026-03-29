import { expect, test } from "@playwright/test";

test("cart page leads into checkout shell", async ({ page }) => {
  await page.goto("/cart");

  await expect(page.getByRole("heading", { name: /Review your cart/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Cart summary/i })).toBeVisible();
  await expect(page.locator("meta[name='robots']")).toHaveAttribute(
    "content",
    /noindex/
  );

  await page.getByRole("link", { name: /Continue to checkout/i }).click();

  await expect(page).toHaveURL(/\/checkout$/);
  await expect(page.getByRole("heading", { name: /Checkout shell/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Order summary/i })).toBeVisible();
  await expect(page.getByRole("heading", { name: /Address details/i })).toBeVisible();
  await expect(page.locator("meta[name='robots']")).toHaveAttribute(
    "content",
    /noindex/
  );
});
