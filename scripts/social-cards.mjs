/**
 * Renders one social card (1200×630) per page of the built site.
 *
 *   npm run build && npm run cards
 *
 * Every page declares its card in og:image (see Layout.astro). This script reads dist/,
 * draws the cards that live under /og/ from the page's own title and description,
 * and leaves them next to the pages, so a card can never drift from its page.
 */
import { mkdir, readdir, readFile } from 'node:fs/promises';
import { availableParallelism } from 'node:os';
import { dirname, join } from 'node:path';
import { chromium } from '@playwright/test';

const DIST = 'dist';
const SITE = 'https://antoniopaya22.github.io';
const sections = {
  proyectos: 'Proyectos', projects: 'Projects',
  investigacion: 'Investigación', research: 'Research',
  arquitectura: 'Arquitectura', architecture: 'Architecture',
  blog: 'Blog', writing: 'Writing',
};

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const decode = (s) => s.replace(/&(?:#(\d+)|#x([0-9a-f]+)|(\w+));/gi, (all, dec, hex, name) => (dec ? String.fromCodePoint(+dec) : hex ? String.fromCodePoint(parseInt(hex, 16)) : entities[name] ?? all));
const meta = (html, property) => {
  const m = html.match(new RegExp(`<meta property="${property}" content="([^"]*)"`));
  return m ? decode(m[1]) : undefined;
};

async function readCards() {
  const files = (await readdir(DIST, { recursive: true })).filter((f) => f.endsWith('.html'));
  const cards = await Promise.all(files.map(async (file) => {
    const html = await readFile(join(DIST, file), 'utf8');
    const image = meta(html, 'og:image');
    if (!image?.startsWith(`${SITE}/og/`)) return undefined;
    const path = image.slice(SITE.length);
    const parts = path.replace(/^\/og\//, '').replace(/\.jpg$/, '').split('/').filter((p) => p !== 'en');
    return {
      path,
      // the section name only helps on the pages inside it
      section: parts.length > 1 ? sections[parts[0]] : undefined,
      title: meta(html, 'og:title').replace(/ (?:—|\|) Antonio Payá(?: González)?$/, ''),
      text: meta(html, 'og:description'),
    };
  }));
  return cards.filter(Boolean);
}

const asset = async (path, type) => `data:${type};base64,${(await readFile(path)).toString('base64')}`;

async function template() {
  const font = (name, file) => asset(`node_modules/@fontsource-variable/${name}/files/${file}`, 'font/woff2');
  const [display, sans, mono, photo] = await Promise.all([
    font('bricolage-grotesque', 'bricolage-grotesque-latin-opsz-normal.woff2'),
    font('geist', 'geist-latin-wght-normal.woff2'),
    font('jetbrains-mono', 'jetbrains-mono-latin-wght-normal.woff2'),
    asset('public/images/antonio-paya-gonzalez.jpg', 'image/jpeg'),
  ]);
  return `<!doctype html><meta charset="utf-8"><style>
@font-face { font-family: Display; src: url(${display}); font-weight: 200 800; }
@font-face { font-family: Sans; src: url(${sans}); font-weight: 100 900; }
@font-face { font-family: Mono; src: url(${mono}); font-weight: 100 800; }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; display: flex; flex-direction: column; padding: 60px 72px 58px; color: #E8EDF2; font-family: Sans;
  background: radial-gradient(760px 460px at 100% 0%, rgba(92,225,230,.13), transparent 65%), radial-gradient(620px 420px at 0% 100%, rgba(182,255,59,.10), transparent 65%), #07090C; }
.section { height: 34px; font-size: 25px; font-weight: 500; color: #B6FF3B; }
main { flex: 1; display: flex; flex-direction: column; justify-content: center; }
h1 { font-family: Display; font-weight: 700; font-size: var(--size); line-height: 1.06; letter-spacing: -.03em; text-wrap: balance; }
.text { margin-top: 26px; font-size: 28px; line-height: 1.42; color: #B9C2CC; max-width: 1000px; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden; }
footer { display: flex; align-items: center; gap: 18px; font-size: 24px; }
footer i { width: 68px; height: 68px; border-radius: 50%; background: url(${photo}) 30% 66% / 320%; }
footer b { font-weight: 600; }
footer span { margin-left: auto; font-family: Mono; font-size: 20px; color: #8792A0; }
body::after { content: ''; position: absolute; inset: auto 0 0; height: 6px; background: linear-gradient(90deg, #5CE1E6, #B6FF3B); }
</style><p class="section"></p><main><h1></h1><p class="text"></p></main><footer><i></i><b>Antonio Payá González</b><span>antoniopaya22.github.io</span></footer>`;
}

const cards = await readCards();
if (cards.length === 0) throw new Error(`No page in ${DIST}/ declares a card: run "npm run build" first`);

const html = await template();
const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome' });
const queue = [...cards];
const draw = async () => {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  await page.setContent(html);
  await page.evaluate(() => Promise.all(['Display', 'Sans', 'Mono'].map((f) => document.fonts.load(`500 20px ${f}`))));
  for (let card = queue.pop(); card; card = queue.pop()) {
    const overflow = await page.evaluate(({ section, title, text }) => {
      const h1 = document.querySelector('h1');
      document.querySelector('.section').textContent = section ?? '';
      document.querySelector('.text').textContent = text;
      h1.textContent = title;
      // the largest size that keeps the title in two lines, or in three once it is smaller
      for (const size of [80, 72, 64, 56, 48]) {
        h1.style.setProperty('--size', `${size}px`);
        if (h1.offsetHeight <= size * 1.06 * (size > 64 ? 2 : 3) + 4) return false;
      }
      return true;
    }, card);
    if (overflow) throw new Error(`The title does not fit in its card: ${card.title}`);
    const file = join(DIST, card.path);
    await mkdir(dirname(file), { recursive: true });
    await page.screenshot({ path: file, type: 'jpeg', quality: 88 });
  }
  await page.close();
};
try {
  await Promise.all(Array.from({ length: Math.min(4, availableParallelism()) }, draw));
} finally {
  await browser.close();
}
console.log(`${cards.length} social cards in ${DIST}/og/`);
