import rss from '@astrojs/rss';
import type { Lang } from '../i18n/translations';
import { siteUrl } from './projects';
import { getWriting, writingPath, writingSlug, writingStrings } from './writing';

export const feedPath = (lang: Lang) => (lang === 'es' ? '/rss.xml' : '/en/rss.xml');

/** RSS feed with the articles and notes of one language, newest first. */
export async function writingFeed(lang: Lang) {
  const s = writingStrings[lang];
  const pieces = await getWriting(lang);
  return rss({
    title: `Antonio Payá González · ${s.section}`,
    description: s.indexDescription,
    site: siteUrl,
    customData: `<language>${lang}</language>`,
    items: pieces.map((p) => ({
      title: p.data.title,
      description: p.data.summary,
      link: writingPath(lang, writingSlug(p)),
      pubDate: new Date(`${p.data.date}T00:00:00Z`),
      categories: p.data.tags,
    })),
  });
}
