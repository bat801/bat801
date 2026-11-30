#!/usr/bin/env node
// Structural checks for the built site in dist/.
//
// Verifies, for every generated HTML page:
//   - lang attribute on <html>
//   - non-empty <title> and meta description
//   - canonical link
//   - exactly one <h1>
//   - unique element ids
//   - alt attribute on every <img>
//   - valid JSON-LD blocks
// and checks that the sitemap index and its child sitemap exist.
//
// Usage: node scripts/check-html.mjs

import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const dist = path.resolve('dist');
if (!existsSync(dist)) {
  console.error('dist/ not found. Run `npm run build` first.');
  process.exit(1);
}

async function walk(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) files.push(...(await walk(full)));
    else if (entry.name.endsWith('.html')) files.push(full);
  }
  return files;
}

const pages = await walk(dist);
const problems = [];

for (const file of pages) {
  const html = await readFile(file, 'utf8');
  const page = path.relative(dist, file).replace(/\\/g, '/');

  if (!/<html[^>]+lang="[a-z]{2}/.test(html)) problems.push(`${page}: missing lang attribute`);

  const title = html.match(/<title>([^<]*)<\/title>/)?.[1]?.trim();
  if (!title) problems.push(`${page}: empty or missing <title>`);

  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1]?.trim();
  if (!description) problems.push(`${page}: empty or missing meta description`);

  if (!/<link rel="canonical" href="[^"]+"/.test(html)) {
    problems.push(`${page}: missing canonical link`);
  }

  const h1Count = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1Count !== 1) problems.push(`${page}: expected one <h1>, found ${h1Count}`);

  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
  const seen = new Set();
  for (const id of ids) {
    if (seen.has(id)) problems.push(`${page}: duplicate id "${id}"`);
    seen.add(id);
  }

  for (const match of html.matchAll(/<img\b[^>]*>/g)) {
    if (!/\salt="[^"]*"/.test(match[0])) problems.push(`${page}: <img> without alt`);
  }

  for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try {
      JSON.parse(match[1]);
    } catch (error) {
      problems.push(`${page}: invalid JSON-LD (${error.message})`);
    }
  }
}

const sitemapIndex = path.join(dist, 'sitemap-index.xml');
if (!existsSync(sitemapIndex)) {
  problems.push('sitemap-index.xml is missing');
} else {
  const sitemaps = [...(await readFile(sitemapIndex, 'utf8')).matchAll(/<loc>([^<]+)<\/loc>/g)];
  if (!sitemaps.length) problems.push('sitemap-index.xml lists no sitemaps');
  for (const [, url] of sitemaps) {
    const name = url.split('/').pop();
    if (!name || !existsSync(path.join(dist, name))) problems.push(`missing sitemap file: ${url}`);
  }
}

console.log(`HTML pages:   ${pages.length}`);
console.log(`Problems:     ${problems.length}`);

if (problems.length) {
  console.log(`\n${problems.join('\n')}`);
  process.exit(1);
}

console.log('\nHTML check passed.');
