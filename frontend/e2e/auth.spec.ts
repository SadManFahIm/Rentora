import { test, expect } from "@playwright/test";

/**
 * Authentication E2E smoke tests — verify auth pages load without crashing.
 * No form interaction, no credentials, no DOM selectors that depend on
 * the component library structure. CI-safe.
 */

test("login page loads", async ({ page }) => {
  await page.goto("/login");
  await page.waitForTimeout(3000);
  await expect(page.locator("body")).not.toBeEmpty();
});

test("signup page loads", async ({ page }) => {
  await page.goto("/signup");
  await page.waitForTimeout(3000);
  await expect(page.locator("body")).not.toBeEmpty();
});

test("auth page loads", async ({ page }) => {
  await page.goto("/auth");
  await page.waitForTimeout(3000);
  await expect(page.locator("body")).not.toBeEmpty();
});

test("auth dialog fits the viewport and stays above the navbar", async ({ page }) => {
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/auth");
  const dialog = page.getByRole("dialog");
  // trial clicks fail when the button is off-screen or covered by another element
  await dialog.getByRole("button", { name: "Close" }).click({ trial: true });
  await dialog.getByRole("button", { name: "Back to Home" }).click({ trial: true });
});
