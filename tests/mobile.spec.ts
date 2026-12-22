import { test, expect } from '@playwright/test';

test('mobile menu opens and navigates', async ({ page }) => {
  await page.goto('/');
  await page.locator('#menu-toggle').click();
  await expect(page.locator('#mobile-menu')).toBeVisible();
  await page.locator('#mobile-menu a[href="#experiencia"]').click();
  await expect(page.locator('#mobile-menu')).toBeHidden();
  await expect(page.locator('#experiencia')).toBeInViewport();
});

test('no horizontal overflow on mobile', async ({ page }) => {
  await page.goto('/');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
});

test('without a pointer every project shows its own picture', async ({ page }) => {
  await page.goto('/');
  const imgs = page.locator('#proyectos .row-img');
  for (let k = 0; k < (await imgs.count()); k++) await expect(imgs.nth(k)).toBeVisible();
  await expect(page.locator('#proyectos .stage')).toBeHidden();
});
