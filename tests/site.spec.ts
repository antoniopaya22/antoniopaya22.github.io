import { test, expect, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

/** Collects console errors and CSP violations while a page is open. */
function trackErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

const run = async (page: Page, cmd: string) => {
  const input = page.locator('#term-input');
  await input.fill(cmd);
  await input.press('Enter');
};

test.describe('home', () => {
  test('renders ES and EN without console or CSP errors', async ({ page }) => {
    const errors = trackErrors(page);
    for (const path of ['/', '/en/']) {
      await page.goto(path);
      await expect(page.locator('h1')).toContainText('Antonio Payá');
      await expect(page.locator('main section[id]')).toHaveCount(9);
    }
    expect(errors).toEqual([]);
  });

  test('has no serious accessibility violations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const results = await new AxeBuilder({ page })
      .exclude('#net')
       // gradient/animated text is reported as false positives
      .analyze();
    const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''));
    expect(serious.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
});

test.describe('terminal', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('#term-input').click();
  });

  test('help lists the commands', async ({ page }) => {
    await run(page, 'help');
    await expect(page.locator('#term-out')).toContainText('publications');
  });

  test('publications lists every paper with a DOI link', async ({ page }) => {
    await run(page, 'publications');
    await expect(page.locator('#term-out a[href^="https://doi.org/"]')).toHaveCount(5);
  });

  test('unknown commands are reported', async ({ page }) => {
    await run(page, 'rmdir everything');
    await expect(page.locator('#term-out')).toContainText('comando no encontrado');
  });

  test('the hidden CTF can be solved', async ({ page }) => {
    await run(page, 'ls -a');
    await expect(page.locator('#term-out')).toContainText('.flag.enc');
    await run(page, 'base64 -d U1lOVHttcmViX2dlaGZnX2FyaXJlX2dlaGZnfQ==');
    await expect(page.locator('#term-out')).toContainText('SYNT{');
    await run(page, 'submit FLAG{nope}');
    await expect(page.locator('#term-out')).toContainText('incorrecta');
    await run(page, 'submit FLAG{zero_trust_never_trust}');
    await expect(page.locator('#term-out')).toContainText('Flag correcta');
  });
});

test('command palette filters and navigates', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Control+k');
  const dialog = page.locator('#palette');
  await expect(dialog).toBeVisible();
  await page.locator('#pal-input').fill('docencia');
  await expect(dialog.locator('.pal-item:not([hidden])')).toHaveCount(1);
  await page.keyboard.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(page.locator('#docencia')).toBeInViewport();
});

test('the search opens on inner pages and finds cases without accents', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/blog/');
  await page.locator('[data-palette-open]').click();
  const dialog = page.locator('#palette');
  await expect(dialog).toBeVisible();
  await page.locator('#pal-input').fill('web estatica');
  const hit = dialog.locator('.pal-item:not([hidden])', { hasText: 'Arquitectura' }).first();
  await expect(hit).toBeVisible();
  await hit.click();
  await expect(page).toHaveURL(/\/arquitectura\/[a-z0-9-]+\/$/);
  expect(errors).toEqual([]);
});

test('the main navigation is short and reaches the architecture and writing pages', async ({ page }) => {
  await page.goto('/en/');
  const nav = page.locator('.nav-link');
  await expect(nav).toHaveCount(6);
  await expect(page.locator('.nav-link[href="/en/architecture/"]')).toBeVisible();
  await page.locator('.nav-link[href="/en/writing/"]').click();
  await expect(page.locator('.nav-link[aria-current="page"]')).toHaveText('writing');
});

test('theme toggle persists', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-theme-toggle]').first().click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
});

test('CV pages render two A4 pages and link their PDF', async ({ page, request }) => {
  for (const [path, pdf] of [['/cv/', '/cv-antonio-paya.pdf'], ['/en/cv/', '/cv-antonio-paya-en.pdf']]) {
    await page.goto(path);
    await expect(page.locator('.page')).toHaveCount(2);
    await expect(page.locator(`a[href="${pdf}"]`)).toBeVisible();
    expect((await request.get(pdf)).status()).toBe(200);
  }
});

test('404 page echoes the requested path', async ({ page }) => {
  await page.goto('/404.html');
  await expect(page.locator('#nf-path')).toHaveText('/404.html');
});

test('security.txt is published', async ({ request }) => {
  const res = await request.get('/.well-known/security.txt');
  expect(res.status()).toBe(200);
  expect(await res.text()).toContain('Contact: mailto:');
});

test.describe('project pages', () => {
  test('index lists every project and each page links back home and to its translation', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/proyectos/');
    const cards = page.locator('.pi-card');
    expect(await cards.count()).toBeGreaterThanOrEqual(6);
    await page.goto('/proyectos/apollon/');
    await expect(page.locator('h1')).toHaveText('Apollon');
    await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://antoniopaya22.github.io/en/projects/apollon/');
    expect(await page.locator('script[type="application/ld+json"]').textContent()).toContain('SoftwareSourceCode');
    await expect(page.locator('a.nav-link[aria-current="page"]')).toHaveAttribute('href', '/proyectos/');
    await expect(page.locator('a.nav-link').last()).toHaveAttribute('href', '/#contacto');
    await page.goto('/en/projects/apollon/');
    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    expect(errors).toEqual([]);
  });

  test('home project cards open their page', async ({ page }) => {
    await page.goto('/');
    await page.locator('#proyectos .r-page').first().click();
    await expect(page).toHaveURL(/\/proyectos\/[a-z0-9-]+\/$/);
  });
});

test('a paper page explains the paper, cites it and pairs with its translation', async ({ page }) => {
  const errors = trackErrors(page);
  await page.goto('/');
  await page.locator('#investigacion a.pub[href="/investigacion/apollon/"]').click();
  await expect(page.locator('h1')).toContainText('Apollon: A robust defense system');
  await expect(page.locator('meta[name="citation_doi"]')).toHaveAttribute('content', '10.1016/j.cose.2023.103546');
  await expect(page.locator('meta[name="citation_author"]')).toHaveCount(4);
  await expect(page.locator('link[rel="alternate"][hreflang="en"]')).toHaveAttribute('href', 'https://antoniopaya22.github.io/en/research/apollon/');
  await expect(page.locator('[data-cite^="@article"]')).toHaveCount(1);
  await page.goto('/');
  await expect(page.locator('#investigacion a.pub[href^="/investigacion/"]')).toHaveCount(5);
  await page.goto('/en/research/apollon/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  expect(errors).toEqual([]);
});

test('the research index lists every paper, the ongoing work and the thesis', async ({ page }) => {
  const errors = trackErrors(page);
  for (const [path, other] of [['/investigacion/', '/en/research/'], ['/en/research/', '/investigacion/']]) {
    await page.goto(path);
    await expect(page.locator(`.ri-item[href^="${path}"]`)).toHaveCount(5);
    await expect(page.locator('#ri-ongoing ~ ul .ri-item')).toHaveCount(2);
    await expect(page.locator('#ri-thesis')).toBeVisible();
    await expect(page.locator(`link[rel="alternate"][hreflang="${other.startsWith('/en') ? 'en' : 'es'}"]`)).toHaveAttribute('href', `https://antoniopaya22.github.io${other}`);
    await expect(page.locator('a.nav-link[aria-current="page"]')).toHaveAttribute('href', path);
  }
  await page.goto('/investigacion/apollon/');
  await page.locator('.pp-back a').click();
  await expect(page).toHaveURL(/\/investigacion\/$/);
  await page.goto('/');
  await expect(page.locator('#investigacion a[href="/investigacion/"]')).toBeVisible();
  expect(errors).toEqual([]);
});

test('the research index has no serious accessibility violations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/investigacion/');
  const results = await new AxeBuilder({ page }).analyze();
  const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''));
  expect(serious.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
});

test('every page in the sitemap has its own social card', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap-0.xml')).text();
  const pages = [...sitemap.matchAll(/<loc>https:\/\/[^/]+([^<]*)<\/loc>/g)].map((m) => m[1]);
  expect(pages.length).toBeGreaterThan(100);
  const seen = new Set<string>();
  for (const path of pages) {
    const html = await (await request.get(path)).text();
    const image = html.match(/property="og:image" content="https:\/\/[^/]+([^"]+)"/)?.[1];
    expect(image, path).toBeDefined();
    expect((await request.head(image!)).status(), `${path} → ${image}`).toBe(200);
    seen.add(image!);
  }
  // both homes share the card with the photo
  expect(seen.size).toBe(pages.length - 1);
});

test('the home shows the picture of the project under the pointer or the focus', async ({ page }) => {
  await page.goto('/');
  const row = (n: number) => page.locator('#proyectos .row').nth(n);
  const shown = page.locator('#proyectos .shot.on');
  await expect(page.locator('#proyectos .shot')).toHaveCount(await page.locator('#proyectos .row').count());
  await row(2).hover();
  await expect(shown).toHaveCount(1);
  await expect(shown.locator('img')).toHaveAttribute('src', /projects\/palimpsesto\.webp$/);
  await row(4).locator('a').first().focus();
  await expect(shown.locator('img')).toHaveAttribute('src', /projects\/secure-sdp\.webp$/);
});

test.describe('architecture', () => {
  test('platform tabs switch the diagram, notes and table', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/arquitectura/web-app/');
    const svc = (p: string) => page.locator(`.dg .svc-${p}`).first();
    await expect(svc('onprem')).toBeVisible();
    await expect(svc('aws')).toBeHidden();
    await page.getByRole('tab', { name: 'AWS' }).click();
    await expect(svc('aws')).toBeVisible();
    await expect(svc('onprem')).toBeHidden();
    await expect(page.locator('#pf-aws')).toBeVisible();
    await expect(page.locator('#pf-onprem')).toBeHidden();
    await expect(page).toHaveURL(/\?p=aws$/);
    await page.goto('/arquitectura/background-jobs/?p=gcp');
    await expect(page.getByRole('tab', { name: 'Google Cloud' })).toHaveAttribute('aria-selected', 'true');
    expect(errors).toEqual([]);
  });

  test('has no serious accessibility violations', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/arquitectura/web-app/');
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) => ['serious', 'critical'].includes(v.impact ?? ''));
    expect(serious.map((v) => `${v.id}: ${v.nodes.length}`)).toEqual([]);
  });
});
