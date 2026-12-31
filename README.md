# antoniopaya22.github.io

Personal website of **Antonio Payá González** — Software Architect at TheNextPangea, Professor at UNIR and PhD in Computer Science.

🌐 **Live:** [antoniopaya22.github.io](https://antoniopaya22.github.io) · [English](https://antoniopaya22.github.io/en/)

## Stack

- [Astro](https://astro.build) static site, bilingual (ES/EN) via `src/i18n/translations.ts`
- Playwright end-to-end + axe accessibility tests (`npm test`), run on every PR and before every deploy
- Dependabot weekly; grouped minor/patch updates auto-merge once CI passes
- Editorial design: Instrument Serif, Schibsted Grotesk and IBM Plex Mono; light/dark themes
- SEO: JSON-LD (`Person`, `WebSite`), Open Graph, hreflang, sitemap
- Deployed to GitHub Pages with GitHub Actions on every push to `master`

## Development

```bash
npm ci
npm run dev      # http://localhost:4321
npm run build    # output in dist/
npm run cards    # draws the social card of every page into dist/og/
npm test         # needs the two steps above
```

Requires Node.js 22.12+.

## Structure

```
src/
├── components/   # page sections (Hero, About, Experience, Teaching, Research, ...)
├── data/         # language-independent data (publications, profiles)
├── i18n/         # all copy in Spanish and English
├── layouts/      # base layout, meta tags and structured data
└── pages/        # / (es) and /en/
public/           # images, CV, favicon, robots.txt
```

## License

The code is [MIT](LICENSE): you can reuse it for your own site.

The MIT license does not cover the content, which is © Antonio Payá González, all rights reserved:

- the articles, project pages and personal copy (`src/content/`, and the text in `src/i18n/` and `src/data/`);
- the photos, project pictures and social card (`public/images/`);
- the CV (`src/components/cv/` text and `public/cv-*.pdf`).

Company and university logos belong to their owners. If you start from this repository, replace all of the above
with your own.
