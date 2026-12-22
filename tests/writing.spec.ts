import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

test('writing index lists articles and notes, newest first, in both languages', async ({ page }) => {
  const errors = trackErrors(page);
  for (const path of ['/blog/', '/en/writing/']) {
    await page.goto(path);
    await expect(page.locator('.wi-item')).toHaveCount(3);
    await expect(page.locator('.kind-article')).toHaveCount(1);
    await expect(page.locator('.kind-note')).toHaveCount(2);
  }
  await page.locator('.wi-item', { hasText: 'Six years' }).click();
  await expect(page).toHaveURL(/\/en\/writing\/six-years-go-template\/$/);
  await expect(page.locator('h1')).toContainText('deciding what to delete');
  await expect(page.locator('.wp-links a').first()).toHaveAttribute('href', /go-rest-template\/tree\/1\.0\.0$/);
  expect(errors).toEqual([]);
});

test('the language switch keeps the same piece', async ({ page }) => {
  await page.goto('/blog/skipped-is-not-passed/');
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', /\/en\/writing\/skipped-is-not-passed\/$/);
});

test('the home projects section links the writing index', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href$="/blog/"]').first()).toBeVisible();
});

test('writing pages have no serious accessibility violations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const path of ['/en/writing/', '/en/writing/six-years-go-template/']) {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''));
    expect(serious.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  }
});

test('each language has an RSS feed linked from its pages', async ({ page, request }) => {
  for (const [path, feed, piece] of [['/blog/', '/rss.xml', '/blog/six-years-go-template/'], ['/en/writing/', '/en/rss.xml', '/en/writing/six-years-go-template/']]) {
    await page.goto(path);
    await expect(page.locator('link[type="application/rss+xml"]')).toHaveAttribute('href', feed);
    const res = await request.get(feed);
    expect(res.ok()).toBe(true);
    const xml = await res.text();
    expect(xml.match(/<item>/g)).toHaveLength(3);
    expect(xml).toContain(`https://antoniopaya22.github.io${piece}`);
  }
});

test('the old Spanish addresses lead to the blog', async ({ page }) => {
  await page.goto('/escritos/six-years-go-template/');
  await expect(page).toHaveURL(/\/blog\/six-years-go-template\/$/);
  await page.goto('/escritos/');
  await expect(page).toHaveURL(/\/blog\/$/);
});

test('the blog lists the reference architectures and filters them', async ({ page }) => {
  await page.goto('/blog/');
  expect(await page.locator('.wi-arch').count()).toBeGreaterThanOrEqual(35);
  await page.locator('[data-show="archs"]').click();
  await expect(page.locator('.wi-list')).toBeHidden();
  await expect(page).toHaveURL(/\?ver=archs$/);
  await page.locator('.wi-arch').first().click();
  await expect(page).toHaveURL(/\/arquitectura\//);
});
