import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), href: z.url() });

/**
 * One Markdown file per project and language:
 *   src/content/projects/es/<slug>.md  →  /proyectos/<slug>/
 *   src/content/projects/en/<slug>.md  →  /en/projects/<slug>/
 * Both files of a project share the same <slug>.
 */
const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    /** page title for search results: what it is, not only its name */
    seoTitle: z.string().max(65),
    /** one line under the title */
    tagline: z.string(),
    /** meta description, at most 160 characters */
    description: z.string().max(160),
    kind: z.enum(['research', 'oss', 'product']),
    year: z.number().int(),
    /** e.g. "Computers & Security, 2024" or "En producción" */
    status: z.string(),
    repo: z.url().optional(),
    site: z.url().optional(),
    paper: z.url().optional(),
    stack: z.array(z.string()),
    /** 2–4 headline facts taken from the project site, never invented */
    facts: z.array(z.object({ value: z.string(), label: z.string() })).max(4),
    /** deep links into the project's own site */
    links: z.array(link),
    /** lower comes first */
    order: z.number().int(),
  }),
});

const platformNotes = z.object({
  /** one sentence: how this platform solves the case */
  summary: z.string(),
  /** 3–5 bullets: why these services, gotchas, what drives the cost */
  notes: z.array(z.string()).min(2).max(6),
});

const perPlatform = { onprem: z.string(), aws: z.string(), azure: z.string(), gcp: z.string() };

const tier = z.object({
  name: z.string(),
  /** who it is for: scale, team, constraints */
  when: z.string(),
  /** relative monthly cost, 1 (€) to 4 (€€€€) */
  cost: z.number().int().min(1).max(4),
  /** operational effort, 1 (low) to 3 (high) */
  ops: z.number().int().min(1).max(3),
  /** optional indicative figure, only when checked against official list prices */
  estimate: z.string().optional(),
  /** how this option is built on each platform */
  ...perPlatform,
  tradeoffs: z.string(),
});

const extension = z.object({
  name: z.string(),
  when: z.string(),
  /** effect on the bill */
  cost: z.enum(['low', 'medium', 'high']),
  ...perPlatform,
});

/** A decision the reader makes before seeing the answer; optional, one per case at most. */
const exercise = z.object({
  /** the decision, phrased as a question */
  question: z.string(),
  /** the scenario in two or three sentences */
  setup: z.string(),
  /** what the reader has to decide, one item per job or component */
  decide: z.array(z.string()).min(2).max(4),
  /** the answer, revealed on demand; Markdown bold and code allowed */
  answer: z.array(z.string()).min(2).max(5),
  /** how the same decision is enforced on each platform */
  platforms: z.object(perPlatform),
  /** an existing test the reader can inspect */
  test: link,
  /** a question the offline tests leave unanswered */
  open: z.string(),
});

/** A one-page sheet to take to a design review; optional. */
const review = z.object({
  decision: z.string(),
  alternatives: z.array(z.object({ name: z.string(), tradeoff: z.string() })).min(2).max(3),
  /** conditions that would change the decision */
  switchIf: z.array(z.string()).min(2).max(5),
  evidence: z.array(link).min(1).max(5),
  /** what has been verified and how: offline tests, live deployment … */
  status: z.string(),
  /** ISO date of the last review */
  updated: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
});

/**
 * One Markdown file per case and language:
 *   src/content/architecture/es/<slug>.md  →  /arquitectura/<slug>/
 *   src/content/architecture/en/<slug>.md  →  /en/architecture/<slug>/
 * The diagram and the service per platform live in src/data/architecture.ts (shared by both languages).
 */
const architecture = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/architecture' }),
  schema: z.object({
    title: z.string(),
    /** short label for the sidebar */
    short: z.string(),
    /** one or two sentences under the title */
    summary: z.string(),
    description: z.string().max(160),
    order: z.number().int(),
    /** what the solution has to guarantee */
    requirements: z.array(z.string()).min(3).max(6),
    platforms: z.object({ onprem: platformNotes, aws: platformNotes, azure: platformNotes, gcp: platformNotes }),
    /** 3 options from cheapest/smallest to largest/most resilient, compared in one table */
    tiers: z.array(tier).min(3).max(4).optional(),
    /** add-ons that extend the base design: cache, load balancing, replicas … */
    extensions: z.array(extension).min(3).max(8).optional(),
    /** case-specific ways to cut the bill */
    savings: z.array(z.string()).min(3).max(8).optional(),
    exercise: exercise.optional(),
    review: review.optional(),
  }),
});

/** Cross-cutting guides shown above the cases: long-form Markdown with tables. */
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    short: z.string(),
    summary: z.string(),
    description: z.string().max(160),
    order: z.number().int(),
  }),
});


/**
 * Articles and short notes, one Markdown file per piece and language:
 *   src/content/writing/es/<slug>.md  →  /blog/<slug>/
 *   src/content/writing/en/<slug>.md  →  /en/writing/<slug>/
 * A note answers one question with an example and its result.
 */
const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    /** one or two sentences under the title and in the list */
    summary: z.string(),
    description: z.string().max(160),
    kind: z.enum(['article', 'note']),
    /** ISO date of publication */
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    tags: z.array(z.string()).max(5),
    /** code, pull requests or releases the piece is about */
    links: z.array(link).max(6).default([]),
    /** copies of the piece published elsewhere, each with a canonical link back here */
    syndication: z.array(link).max(4).default([]),
  }),
});

/**
 * One Markdown file per published paper and language, in plain words:
 *   src/content/papers/es/<slug>.md  →  /investigacion/<slug>/
 *   src/content/papers/en/<slug>.md  →  /en/research/<slug>/
 * Title, authors, journal and results live in src/data/papers.ts (shared by both languages).
 * The body holds the problem and the idea; results and limits come after it.
 */
const papers = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/papers' }),
  schema: z.object({
    /** short name for breadcrumbs and search */
    short: z.string(),
    seoTitle: z.string().max(65),
    description: z.string().max(160),
    /** the paper in one or two sentences, for somebody outside the field */
    summary: z.string(),
    results: z.object({
      /** introduces the charts */
      intro: z.string().optional(),
      /** what each chart shows; the values are in papers.ts */
      measure: z.string().optional(),
      /** what the results cost or leave out */
      after: z.string(),
    }),
    limits: z.array(z.string()).min(1).max(4),
  }),
});

export const collections = { papers, projects, architecture, guides, writing };
