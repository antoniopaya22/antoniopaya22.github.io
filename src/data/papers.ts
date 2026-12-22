import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/translations';

export type Paper = CollectionEntry<'papers'>;

interface Author { given: string; family: string; orcid?: string }
interface Chart { title: string; rows: { name: string; value: number; own?: boolean }[] }

export interface PaperMeta {
  slug: string;
  /** exact title, as published */
  title: string;
  authors: Author[];
  journal: string;
  issn: string;
  publisher: string;
  volume: string;
  /** article number or page range */
  pages: string;
  /** YYYY/MM, the format Google Scholar reads */
  date: string;
  doi: string;
  /** free full text */
  read: string;
  license: string;
  bibkey: string;
  repo?: string;
  /** slug of the related project page */
  project?: string;
  /** percentages, 0–100 */
  charts?: Chart[];
  /** where the numbers come from */
  data?: string;
}

const antonio: Author = { given: 'Antonio', family: 'Payá', orcid: '0000-0003-3733-3805' };

/** Checked against Crossref. */
export const papers: PaperMeta[] = [
  {
    slug: 'apollon',
    title: 'Apollon: A robust defense system against Adversarial Machine Learning attacks in Intrusion Detection Systems',
    authors: [
      antonio,
      { given: 'Sergio', family: 'Arroni', orcid: '0000-0002-4907-8576' },
      { given: 'Vicente', family: 'García-Díaz', orcid: '0000-0003-2037-8548' },
      { given: 'Alberto', family: 'Gómez', orcid: '0000-0003-3570-4043' },
    ],
    journal: 'Computers & Security',
    issn: '0167-4048',
    publisher: 'Elsevier',
    volume: '136',
    pages: '103546',
    date: '2024/01',
    doi: '10.1016/j.cose.2023.103546',
    read: 'https://doi.org/10.1016/j.cose.2023.103546',
    license: 'CC BY-NC-ND 4.0',
    bibkey: 'paya2024apollon',
    repo: 'https://github.com/antoniopaya22/apollon',
    project: 'apollon',
    data: 'https://github.com/antoniopaya22/apollon/tree/main/research/results',
    charts: [
      {
        title: 'ZOO',
        rows: [
          { name: 'Apollon', value: 87.7, own: true },
          { name: 'Decision Tree', value: 57.8 },
          { name: 'Naive Bayes', value: 55.0 },
          { name: 'Random Forest', value: 54.6 },
          { name: 'Neural network', value: 52.6 },
          { name: 'Logistic Regression', value: 4.2 },
        ],
      },
      {
        title: 'HopSkipJump',
        rows: [
          { name: 'Apollon', value: 52.6, own: true },
          { name: 'Logistic Regression', value: 18.0 },
          { name: 'Decision Tree', value: 1.0 },
          { name: 'Naive Bayes', value: 0 },
          { name: 'Random Forest', value: 0 },
          { name: 'Neural network', value: 0 },
        ],
      },
    ],
  },
];

export const paperByDoi = (doi: string) => papers.find((p) => p.doi === doi);

/** "es/apollon" → "apollon" */
export const paperSlug = (p: Paper) => p.id.split('/').slice(1).join('/');

export const paperPath = (lang: Lang, slug: string) => (lang === 'es' ? `/investigacion/${slug}/` : `/en/research/${slug}/`);

/** Paper pages of one language, newest first */
export async function getPapers(lang: Lang): Promise<Paper[]> {
  const all = await getCollection('papers', (p) => p.id.startsWith(`${lang}/`));
  const rank = (p: Paper) => papers.findIndex((m) => m.slug === paperSlug(p));
  return all.sort((a, b) => rank(a) - rank(b));
}

const tex = (s: string) => s.replace(/&/g, '\\&').replace(/([áéíóúÁÉÍÓÚ])/g, (c) => {
  const plain = c.normalize('NFD')[0];
  return plain === 'i' ? "{\\'\\i}" : `{\\'${plain}}`;
});

export function bibtex(p: PaperMeta): string {
  const fields = [
    ['title', `{${p.title}}`],
    ['author', `{${p.authors.map((a) => `${tex(a.family)}, ${tex(a.given)}`).join(' and ')}}`],
    ['journal', `{${tex(p.journal)}}`],
    ['volume', `{${p.volume}}`],
    ['pages', `{${p.pages}}`],
    ['year', `{${p.date.slice(0, 4)}}`],
    ['doi', `{${p.doi}}`],
  ];
  return `@article{${p.bibkey},\n${fields.map(([k, v]) => `  ${k.padEnd(7)} = ${v}`).join(',\n')}\n}`;
}

export function apa(p: PaperMeta): string {
  const names = p.authors.map((a) => `${a.family}, ${a.given.split(' ').map((g) => `${g[0]}.`).join(' ')}`);
  const list = names.length > 1 ? `${names.slice(0, -1).join(', ')}, & ${names.at(-1)}` : names[0];
  return `${list} (${p.date.slice(0, 4)}). ${p.title}. ${p.journal}, ${p.volume}, ${p.pages}. https://doi.org/${p.doi}`;
}

export const paperStrings = {
  es: {
    section: 'Investigación',
    kind: 'Artículo científico',
    read: 'Leer el artículo',
    free: 'gratis',
    code: 'Código',
    cite: 'Citar',
    results: 'Resultados',
    limits: 'Lo que no resuelve',
    source: 'Datos: tablas de resultados del repositorio',
    citeTitle: 'Cómo citarlo',
    copy: 'Copiar',
    copied: 'Cita copiada',
    authors: 'Autores',
    journal: 'Publicado en',
    cited: 'Citas',
    citedNote: 'según Crossref',
    license: 'Licencia',
    project: 'El software',
    projectText: 'Cómo funciona por dentro y cómo probarlo',
    back: 'Toda la investigación',
    names: { 'Decision Tree': 'Árbol de decisión', 'Logistic Regression': 'Regresión logística', 'Neural network': 'Red neuronal' } as Record<string, string>,
  },
  en: {
    section: 'Research',
    kind: 'Research paper',
    read: 'Read the paper',
    free: 'free',
    code: 'Code',
    cite: 'Cite',
    results: 'Results',
    limits: 'What it does not solve',
    source: 'Data: result tables in the repository',
    citeTitle: 'How to cite it',
    copy: 'Copy',
    copied: 'Citation copied',
    authors: 'Authors',
    journal: 'Published in',
    cited: 'Citations',
    citedNote: 'according to Crossref',
    license: 'Licence',
    project: 'The software',
    projectText: 'How it works inside and how to try it',
    back: 'All research',
    names: { 'Decision Tree': 'Decision tree', 'Logistic Regression': 'Logistic regression' } as Record<string, string>,
  },
} as const;
