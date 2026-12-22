import type { Lang } from '../i18n/translations';
import { archPath, archSlug, getCases, getGuides, guidePath } from './architecture';
import { getProjects, projectPath, slugOf } from './projects';
import { getPapers, paperPath, paperSlug } from './papers';
import { getWriting, writingPath, writingSlug, writingStrings } from './writing';

const kinds = {
  es: { case: 'Arquitectura', guide: 'Guía', project: 'Proyecto', paper: 'Artículo científico' },
  en: { case: 'Architecture', guide: 'Guide', project: 'Project', paper: 'Paper' },
} as const;

/** Pages the search dialog can jump to: t(itle), k(ind), u(rl) and extra s(earch) words. */
export async function searchIndex(lang: Lang) {
  const k = kinds[lang];
  const [projects, cases, guides, writing, papers] = await Promise.all([getProjects(lang), getCases(lang), getGuides(lang), getWriting(lang), getPapers(lang)]);
  return [
    ...projects.map((p) => ({ t: p.data.title, k: k.project, u: projectPath(lang, slugOf(p)), s: `${p.data.tagline} ${p.data.stack.join(' ')}` })),
    ...papers.map((p) => ({ t: p.data.short, k: k.paper, u: paperPath(lang, paperSlug(p)), s: p.data.description })),
    ...writing.map((p) => ({ t: p.data.title, k: writingStrings[lang].kind[p.data.kind], u: writingPath(lang, writingSlug(p)), s: p.data.tags.join(' ') })),
    ...cases.map((c) => ({ t: c.data.title, k: k.case, u: archPath(lang, archSlug(c)), s: c.data.description })),
    ...guides.map((g) => ({ t: g.data.title, k: k.guide, u: guidePath(lang, g.id.split('/').slice(1).join('/')), s: g.data.description })),
  ];
}
