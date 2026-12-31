import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/translations';

export type Paper = CollectionEntry<'papers'>;

interface Author { given: string; family: string; orcid?: string }
interface Chart {
  title: string;
  /** value that fills the whole width; 100 when omitted */
  max?: number;
  rows: { name: string; value: number; own?: boolean }[];
}

export interface PaperMeta {
  slug: string;
  /** exact title, as published */
  title: string;
  authors: Author[];
  /** absent in preprints */
  journal?: { name: string; issn: string; volume: string; issue?: string; /** article number or page range */ pages: string };
  publisher: string;
  /** YYYY or YYYY/MM, the format Google Scholar reads */
  date: string;
  doi: string;
  /** free full text */
  read: string;
  /** the free copy is the accepted manuscript, not the publisher's version */
  accepted?: boolean;
  license?: string;
  bibkey: string;
  repo?: string;
  /** slug of the related project page */
  project?: string;
  /** the highlighted row is the paper's own proposal */
  charts?: Chart[];
  /** where the numbers come from */
  data?: string;
}

const antonio: Author = { given: 'Antonio', family: 'Payá', orcid: '0000-0003-3733-3805' };
const vicente: Author = { given: 'Vicente', family: 'García-Díaz', orcid: '0000-0003-2037-8548' };
const alberto: Author = { given: 'Alberto', family: 'Gómez', orcid: '0000-0003-3570-4043' };
const redondo: Author = { given: 'José Manuel', family: 'Redondo', orcid: '0000-0002-0939-0186' };
const ijis = { name: 'International Journal of Information Security', issn: '1615-5262' };
const cose = { name: 'Computers & Security', issn: '0167-4048' };

/** Checked against Crossref. */
export const papers: PaperMeta[] = [
  {
    slug: 'iam-ids-sdp',
    title: 'Enhancing software-defined perimeters with integrated identity solutions and threat detection for robust zero trust security',
    authors: [antonio, vicente, alberto],
    journal: { ...ijis, volume: '24', issue: '4', pages: '178' },
    publisher: 'Springer',
    date: '2025/07',
    doi: '10.1007/s10207-025-01099-9',
    read: 'https://hdl.handle.net/10651/82366',
    accepted: true,
    license: 'CC BY-NC-ND',
    bibkey: 'paya2025enhancing',
    repo: 'https://github.com/antoniopaya22/iam-ids-sdp',
    project: 'iam-ids-sdp',
    data: 'https://antoniopaya22.github.io/iam-ids-sdp/performance/#results-as-reported-in-the-paper',
    charts: [
      { title: '1 client, 1 gateway', max: 250, rows: [{ name: 'Classic SDP', value: 103 }, { name: 'With identity and IDS', value: 181, own: true }] },
      { title: '1 client, 2 gateways', max: 250, rows: [{ name: 'Classic SDP', value: 115 }, { name: 'With identity and IDS', value: 180, own: true }] },
      { title: '1 client, 5 gateways', max: 250, rows: [{ name: 'Classic SDP', value: 137 }, { name: 'With identity and IDS', value: 230, own: true }] },
      { title: '5 clients, 10 gateways', max: 250, rows: [{ name: 'Classic SDP', value: 143 }, { name: 'With identity and IDS', value: 247, own: true }] },
    ],
  },
  {
    slug: 'secure-sdp',
    title: 'SecureSDP: a novel software-defined perimeter implementation for enhanced network security and scalability',
    authors: [antonio, vicente, alberto],
    journal: { ...ijis, volume: '23', issue: '4', pages: '2793–2808' },
    publisher: 'Springer',
    date: '2024/05',
    doi: '10.1007/s10207-024-00863-7',
    read: 'https://hdl.handle.net/10651/75458',
    accepted: true,
    license: 'CC BY-NC-ND',
    bibkey: 'paya2024securesdp',
    repo: 'https://github.com/antoniopaya22/Secure-SDP',
    project: 'secure-sdp',
    data: 'https://antoniopaya22.github.io/Secure-SDP/evaluation/#component-hardening',
    charts: [
      { title: 'Lynis', rows: [{ name: 'Before', value: 52 }, { name: 'After', value: 86, own: true }] },
      { title: 'Chef InSpec', rows: [{ name: 'Before', value: 36.2 }, { name: 'After', value: 64.3, own: true }] },
      { title: 'OpenSCAP', rows: [{ name: 'Before', value: 63.5 }, { name: 'After', value: 82.9, own: true }] },
    ],
  },
  {
    slug: 'apollon',
    title: 'Apollon: A robust defense system against Adversarial Machine Learning attacks in Intrusion Detection Systems',
    authors: [
      antonio,
      { given: 'Sergio', family: 'Arroni', orcid: '0000-0002-4907-8576' },
      vicente,
      alberto,
    ],
    journal: { ...cose, volume: '136', pages: '103546' },
    publisher: 'Elsevier',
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
      {
        title: 'W-GAN',
        rows: [
          { name: 'Apollon', value: 42.5, own: true },
          { name: 'Decision Tree', value: 0 },
          { name: 'Naive Bayes', value: 0 },
          { name: 'Random Forest', value: 0 },
          { name: 'Neural network', value: 0 },
          { name: 'Logistic Regression', value: 0 },
        ],
      },
    ],
  },
  {
    slug: 'sdp-egida',
    title: 'Securing the Software-Defined Perimeter Framework with Automated Security Configuration Deployment Systems',
    authors: [
      { ...antonio, family: 'Payá González' },
      { ...redondo, family: 'Redondo López' },
      { ...vicente, family: 'García Díaz' },
      { ...alberto, family: 'Gómez Gómez' },
    ],
    publisher: 'SSRN',
    date: '2023',
    doi: '10.2139/ssrn.4326496',
    read: 'https://doi.org/10.2139/ssrn.4326496',
    bibkey: 'paya2023securing',
  },
  {
    slug: 'egida',
    title: 'Egida: Automated security configuration deployment systems with early error detection',
    authors: [antonio, { given: 'Alba', family: 'Cotarelo' }, redondo],
    journal: { ...cose, volume: '116', pages: '102638' },
    publisher: 'Elsevier',
    date: '2022/05',
    doi: '10.1016/j.cose.2022.102638',
    read: 'https://doi.org/10.1016/j.cose.2022.102638',
    license: 'CC BY-NC-ND 4.0',
    bibkey: 'paya2022egida',
    repo: 'https://github.com/Egida-Kassandra/egida',
    project: 'egida',
  },
];

export const paperByDoi = (doi: string) => papers.find((p) => p.doi === doi);

/** "es/apollon" → "apollon" */
export const paperSlug = (p: Paper) => p.id.split('/').slice(1).join('/');

export const researchIndexPath = (lang: Lang) => (lang === 'es' ? '/investigacion/' : '/en/research/');

export const paperPath = (lang: Lang, slug: string) => `${researchIndexPath(lang)}${slug}/`;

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

export const yearOf = (p: PaperMeta) => p.date.slice(0, 4);

export function bibtex(p: PaperMeta): string {
  const j = p.journal;
  const fields: [string, string][] = [
    ['title', `{${p.title}}`],
    ['author', `{${p.authors.map((a) => `${tex(a.family)}, ${tex(a.given)}`).join(' and ')}}`],
    ...(j ? [
      ['journal', `{${tex(j.name)}}`],
      ['volume', `{${j.volume}}`],
      ...(j.issue ? [['number', `{${j.issue}}`]] : []),
      ['pages', `{${j.pages.replace('–', '--')}}`],
    ] as [string, string][] : [['note', `{${p.publisher} preprint}`]] as [string, string][]),
    ['year', `{${yearOf(p)}}`],
    ['doi', `{${p.doi}}`],
  ];
  return `@${j ? 'article' : 'misc'}{${p.bibkey},\n${fields.map(([k, v]) => `  ${k.padEnd(7)} = ${v}`).join(',\n')}\n}`;
}

export function apa(p: PaperMeta): string {
  const j = p.journal;
  const names = p.authors.map((a) => `${a.family}, ${a.given.split(' ').map((g) => `${g[0]}.`).join(' ')}`);
  const list = `${names.slice(0, -1).join(', ')}, & ${names.at(-1)}`;
  const where = j ? `${j.name}, ${j.volume}${j.issue ? `(${j.issue})` : ''}, ${j.pages}` : p.publisher;
  return `${list} (${yearOf(p)}). ${p.title}. ${where}. https://doi.org/${p.doi}`;
}

export const paperStrings = {
  es: {
    section: 'Investigación',
    indexTitle: 'Investigación en ciberseguridad — Antonio Payá González',
    indexLead: 'Cuatro artículos en revistas JCR, un preprint y la tesis. Cada artículo tiene una página que explica el problema, los resultados y lo que queda sin resolver.',
    indexDescription: 'Artículos y tesis de Antonio Payá González: Software-Defined Perimeter, detección de intrusiones, adversarial ML y bastionado, con el texto completo.',
    papers: 'Artículos',
    ongoing: 'En curso',
    ongoingText: 'El material ya se puede consultar. Los artículos aún no están publicados.',
    citation: 'cita',
    citations: 'citas',
    kind: 'Artículo científico',
    preprint: 'Preprint',
    accepted: 'manuscrito aceptado',
    read: 'Leer el artículo',
    free: 'gratis',
    code: 'Código',
    cite: 'Citar',
    results: 'Resultados',
    limits: 'Lo que no resuelve',
    source: 'De dónde salen los datos',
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
    names: { 'Decision Tree': 'Árbol de decisión', 'Logistic Regression': 'Regresión logística', 'Neural network': 'Red neuronal', Before: 'Antes', After: 'Después', 'Classic SDP': 'SDP clásico', 'With identity and IDS': 'Con identidad e IDS', '1 client, 1 gateway': '1 cliente, 1 pasarela', '1 client, 2 gateways': '1 cliente, 2 pasarelas', '1 client, 5 gateways': '1 cliente, 5 pasarelas', '5 clients, 10 gateways': '5 clientes, 10 pasarelas' } as Record<string, string>,
  },
  en: {
    section: 'Research',
    indexTitle: 'Cybersecurity research — Antonio Payá González',
    indexLead: 'Four articles in JCR journals, a preprint and the thesis. Each paper has a page that explains the problem, the results and what is left unsolved.',
    indexDescription: 'Papers and thesis by Antonio Payá González: Software-Defined Perimeter, intrusion detection, adversarial ML and hardening, with links to the full text.',
    papers: 'Papers',
    ongoing: 'Ongoing',
    ongoingText: 'The material is already available. The papers are not published yet.',
    citation: 'citation',
    citations: 'citations',
    kind: 'Research paper',
    preprint: 'Preprint',
    accepted: 'accepted manuscript',
    read: 'Read the paper',
    free: 'free',
    code: 'Code',
    cite: 'Cite',
    results: 'Results',
    limits: 'What it does not solve',
    source: 'Where the data comes from',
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
