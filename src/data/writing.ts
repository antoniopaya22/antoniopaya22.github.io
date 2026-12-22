import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/translations';

export type Piece = CollectionEntry<'writing'>;

const section = { es: 'blog', en: 'writing' } as const;

export const writingSlug = (p: Piece) => p.id.split('/').slice(1).join('/');

export function writingIndexPath(lang: Lang): string {
  return lang === 'es' ? `/${section.es}/` : `/en/${section.en}/`;
}

export function writingPath(lang: Lang, slug: string): string {
  return `${writingIndexPath(lang)}${slug}/`;
}

export async function getWriting(lang: Lang): Promise<Piece[]> {
  const all = await getCollection('writing', (p) => p.id.startsWith(`${lang}/`));
  const rank = (p: Piece) => (p.data.kind === 'article' ? 0 : 1);
  return all.sort((a, b) => b.data.date.localeCompare(a.data.date) || rank(a) - rank(b) || a.data.title.localeCompare(b.data.title));
}

export const formatDate = (iso: string, lang: Lang) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(lang === 'es' ? 'es-ES' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

export const writingStrings = {
  es: {
    section: 'Blog',
    indexTitle: 'Blog: artículos, notas y arquitecturas de referencia',
    indexLead: 'Artículos sobre decisiones que tomé manteniendo proyectos abiertos, y notas cortas: una pregunta, un ejemplo y lo que salió. También las arquitecturas de referencia, comparadas en AWS, Azure, Google Cloud y on-premises.',
    indexDescription: 'Blog de Antonio Payá González: artículos y notas sobre Go, Terraform y código abierto, y arquitecturas de referencia en AWS, Azure y GCP.',
    kind: { article: 'Artículo', note: 'Nota' },
    all: 'Todos',
    open: 'Leer',
    related: 'Código y enlaces',
    back: 'Todos los artículos',
    byline: 'Escrito por',
    alsoOn: 'También publicado en',
    feed: 'Suscribirse por RSS',
    filter: 'Mostrar',
    posts: 'Artículos y notas',
    archs: 'Arquitecturas de referencia',
    archIndex: 'Ver el catálogo con diagramas',
  },
  en: {
    section: 'Writing',
    indexTitle: 'Writing: articles, notes and reference architectures',
    indexLead: 'Articles on decisions I made maintaining open source projects, and short notes: one question, an example and what came out. Plus the reference architectures, compared on AWS, Azure, Google Cloud and on-premises.',
    indexDescription: 'Writing by Antonio Payá González: articles and notes on Go, Terraform and open source, and reference architectures on AWS, Azure and GCP.',
    kind: { article: 'Article', note: 'Note' },
    all: 'All',
    open: 'Read',
    related: 'Code and links',
    back: 'All writing',
    byline: 'Written by',
    alsoOn: 'Also published on',
    feed: 'Subscribe via RSS',
    filter: 'Show',
    posts: 'Articles and notes',
    archs: 'Reference architectures',
    archIndex: 'See the catalogue with diagrams',
  },
} as const;
