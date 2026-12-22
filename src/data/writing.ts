import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/translations';

export type Piece = CollectionEntry<'writing'>;

const section = { es: 'escritos', en: 'writing' } as const;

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
    section: 'Escritos',
    indexTitle: 'Escritos: artículos y notas de ingeniería',
    indexLead: 'Artículos sobre decisiones que tomé manteniendo proyectos abiertos, y notas cortas: una pregunta, un ejemplo y lo que salió.',
    indexDescription: 'Artículos y notas de Antonio Payá González sobre arquitectura, Go, Terraform y mantenimiento de proyectos de código abierto.',
    kind: { article: 'Artículo', note: 'Nota' },
    all: 'Todos',
    open: 'Leer',
    related: 'Código y enlaces',
    back: 'Todos los escritos',
    byline: 'Escrito por',
    alsoOn: 'También publicado en',
    feed: 'Suscribirse por RSS',
  },
  en: {
    section: 'Writing',
    indexTitle: 'Writing: engineering articles and notes',
    indexLead: 'Articles on decisions I made maintaining open source projects, and short notes: one question, an example and what came out.',
    indexDescription: 'Articles and notes by Antonio Payá González on architecture, Go, Terraform and maintaining open source projects.',
    kind: { article: 'Article', note: 'Note' },
    all: 'All',
    open: 'Read',
    related: 'Code and links',
    back: 'All writing',
    byline: 'Written by',
    alsoOn: 'Also published on',
    feed: 'Subscribe via RSS',
  },
} as const;
