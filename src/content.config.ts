import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { file } from 'astro/loaders';

const linkSchema = z
  .object({
    repo: z.string().optional(),
    demo: z.string().optional(),
    paper: z.string().optional(),
    certificate: z.string().optional(),
  })
  .default({});

const projects = defineCollection({
  loader: file('./src/content/projects.yaml'),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    role: z.string(),
    period: z.string(),
    status: z.enum(['prototype', 'mvp', 'released', 'archived']),
    domains: z.array(z.string()),
    stack: z.array(z.string()),
    links: linkSchema,
    summary: z.string(),
    problem: z.string(),
    approach: z.string(),
    decisions: z.array(
      z.object({
        title: z.string(),
        detail: z.string(),
      }),
    ),
    outcomes: z.array(z.string()),
    next: z.array(z.string()),
    media: z
      .array(
        z.object({
          id: z.string(),
          alt: z.string(),
          caption: z.string(),
        }),
      )
      .default([]),
    featured: z.boolean().default(false),
    relatedPublication: z.string().optional(),
    relatedCredential: z.string().optional(),
    order: z.number(),
  }),
});

const publications = defineCollection({
  loader: file('./src/content/publications.yaml'),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    authors: z.string(),
    venue: z.string(),
    kind: z.enum(['journal', 'conference', 'software']),
    year: z.number(),
    pages: z.string().optional(),
    doi: z.string().optional(),
    elibraryId: z.string().optional(),
    url: z.string().optional(),
    language: z.string(),
    abstract: z.string(),
    featured: z.boolean().default(false),
  }),
});

const credentials = defineCollection({
  loader: file('./src/content/credentials.yaml'),
  schema: z.object({
    title: z.string(),
    issuer: z.string(),
    year: z.number(),
    kind: z.enum(['degree', 'diploma', 'certificate', 'award', 'grant', 'olympiad']),
    verifyUrl: z.string().optional(),
    note: z.string().optional(),
  }),
});

const events = defineCollection({
  loader: file('./src/content/events.yaml'),
  schema: z.object({
    name: z.string(),
    city: z.string(),
    country: z.string(),
    start: z.string(),
    end: z.string().optional(),
    kind: z.enum(['conference', 'school', 'forum', 'hackathon', 'expo']),
    role: z.enum(['participant', 'speaker', 'organizer']),
    url: z.string().optional(),
  }),
});

const education = defineCollection({
  loader: file('./src/content/education.yaml'),
  schema: z.object({
    institution: z.string(),
    degree: z.string(),
    program: z.string(),
    years: z.string(),
    result: z.string(),
    thesis: z.string().optional(),
    note: z.string().optional(),
  }),
});

export const collections = { projects, publications, credentials, events, education };
