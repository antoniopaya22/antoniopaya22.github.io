import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

test('the keyless CI case hides the answer until asked', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/en/architecture/iam-keyless-ci/');
  const ex = page.locator('#ejercicio');
  await expect(ex.locator('h2')).toContainText('which one may apply a change?');
  await expect(ex.locator('.ex-list')).toBeHidden();
  await ex.locator('summary').click();
  await expect(ex.locator('.ex-list')).toBeVisible();
  await expect(ex.locator('.ex-test')).toHaveAttribute('href', /stack\.tftest\.hcl#L69-L88$/);
  expect(errors).toEqual([]);
});

test('cases are signed and link the review sheet only when they have one', async ({ page }) => {
  await page.goto('/arquitectura/iam-keyless-ci/');
  await expect(page.locator('.ac-sign a[rel="author"]')).toHaveText('Antonio Payá González');
  await page.locator('.ac-review').click();
  await expect(page).toHaveURL(/\/arquitectura\/iam-keyless-ci\/revision\/$/);
  await page.goto('/arquitectura/web-app/');
  await expect(page.locator('.ac-sign')).toBeVisible();
  await expect(page.locator('.ac-review')).toHaveCount(0);
});

test('review sheets render in both languages and print without chrome', async ({ page }) => {
  const errors = trackErrors(page);
  for (const path of ['/arquitectura/iam-keyless-ci/revision/', '/en/architecture/iam-keyless-ci/review/']) {
    await page.goto(path);
    await expect(page.locator('.sheet h1')).toBeVisible();
    await expect(page.locator('.sh-alts > div')).toHaveCount(2);
    await expect(page.locator('.sh-list a').first()).toHaveAttribute('href', /tftest\.hcl$/);
  }
  await page.emulateMedia({ media: 'print' });
  await expect(page.locator('.hdr')).toBeHidden();
  await expect(page.locator('.sh-actions')).toBeHidden();
  await expect(page.locator('.print-url').first()).toBeVisible();
  expect(errors).toEqual([]);
});

test('case and review sheet have no serious accessibility violations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/en/architecture/iam-keyless-ci/', '/en/architecture/iam-keyless-ci/review/']) {
    await page.goto(path);
    if (path.endsWith('ci/')) await page.locator('#ejercicio summary').click();
    const results = await new AxeBuilder({ page }).disableRules(['color-contrast']).analyze();
    const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''));
    expect(serious.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  }
});

test('the index starts from questions and explains what validated means', async ({ page }) => {
  for (const [path, n] of [['/arquitectura/', 3], ['/en/architecture/', 3]] as const) {
    await page.goto(path);
    await expect(page.locator('.rt')).toHaveCount(n);
    await expect(page.locator('.mat')).toHaveCount(3);
  }
  await page.locator('.rt-steps a').first().click();
  await expect(page).toHaveURL(/\/en\/architecture\/iam-keyless-ci\/$/);
});
