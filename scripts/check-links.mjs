#!/usr/bin/env node
// Checks every link in the built site in dist/.
// Internal links must resolve to a file in dist/ and, when an anchor is present,
// to an element with that id. External links must answer with a 2xx or 3xx status.
//
// Usage:
//   node scripts/check-links.mjs               # internal + external
//   node scripts/check-links.mjs --internal    # internal only (fast, offline)
//   node scripts/check-links.mjs --no-anchors  # skip anchor verification
//
// Links to the production origin (https://bat801.github.io) and to the repository that has
// not been created yet are treated as pending: they are reported but do not fail the check.
// Hosts in HOST_RULES that never answer are reported as unverified rather than broken, and
// throttling answers (429 and 5xx) are retried once before they count.

import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const INTERNAL_ONLY = process.argv.includes('--internal');
const CHECK_ANCHORS = !process.argv.includes('--no-anchors');
const TIMEOUT_MS = 20000;
const CONCURRENCY = 6;

// The site is built for a subpath (base in astro.config.mjs) but dist/ is the site root,
// so the base prefix is stripped before resolving an internal href to a file.
const configSource = await readFile(path.resolve('astro.config.mjs'), 'utf8');
const BASE = (configSource.match(/base:\s*'([^']*)'/)?.[1] ?? '/').replace(/\/+$/, '');

function stripBase(hrefPath) {
  if (!BASE) return hrefPath;
  if (hrefPath === BASE) return '/';
  if (hrefPath.startsWith(`${BASE}/`)) return hrefPath.slice(BASE.length);
  return hrefPath;
}

// Some hosts throttle or slow-walk automated requests. For those the check uses a longer
// timeout, retries once, and fetches one URL at a time. A persistent timeout there is
// reported as unverified instead of broken, because the host never answered.
const HOST_RULES = {
  'elibrary.ru': { timeoutMs: 45000, retries: 1, throttled: true },
};

function isPendingUrl(url) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'bat801.github.io') return true;
  } catch {
    return false;
  }
  return false;
}

// LinkedIn answers automated requests with HTTP 999 instead of the page. The profile is
// checked manually; the status is reported, not treated as a failure.
function isBotBlocked(url, status) {
  try {
    const host = new URL(url).hostname;
    if (host.endsWith('linkedin.com') && status === 999) return true;
  } catch {
    return false;
  }
  return false;
}

// On CI the raw step log is not reachable without an account, so failures are surfaced as
// annotations on the run summary as well.
function annotate(level, message) {
  if (process.env.GITHUB_ACTIONS !== 'true') return;
  console.log(`::${level}::${String(message).replace(/\r?\n/g, ' ')}`);
}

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

const htmlFiles = await walk(dist);
const internal = new Map(); // href path -> Set of referencing pages
const external = new Set();

for (const file of htmlFiles) {
  const html = await readFile(file, 'utf8');
  const page = path.relative(dist, file).replace(/\\/g, '/');
  for (const match of html.matchAll(/href="([^"]+)"/g)) {
    const href = match[1].trim();
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) {
      continue;
    }
    if (href.startsWith('/')) {
      const [target, anchor = ''] = href.split('#');
      if (!internal.has(target)) internal.set(target, new Set());
      internal.get(target).add(anchor ? `${page}#${anchor}` : page);
    } else if (/^https?:\/\//i.test(href)) {
      external.add(href.split('#')[0]);
    }
  }
}

function resolveTarget(hrefPath) {
  const localPath = stripBase(hrefPath);
  let target = path.join(dist, decodeURI(localPath));
  if (localPath.endsWith('/')) target = path.join(target, 'index.html');
  if (!existsSync(target) && existsSync(`${target}.html`)) target = `${target}.html`;
  return existsSync(target) ? target : null;
}

const broken = [];
const missingAnchors = [];

for (const [hrefPath, referrers] of [...internal].sort()) {
  const clean = hrefPath.split('?')[0];
  const target = resolveTarget(clean);
  if (!target) {
    broken.push(`${hrefPath} (from ${[...referrers].join(', ')})`);
    continue;
  }
  if (!CHECK_ANCHORS) continue;

  for (const referrer of referrers) {
    const [, anchor] = referrer.split('#');
    if (!anchor) continue;
    const html = await readFile(target, 'utf8');
    const idPresent =
      html.includes(`id="${anchor}"`) ||
      [...html.matchAll(/id="([^"]+)"/g)].some((m) => m[1] === anchor);
    if (!idPresent) missingAnchors.push(`#${anchor} in ${hrefPath} (from ${referrer})`);
  }
}

const failures = [];
const pending = [];
const blocked = [];
const unverified = [];

function hostRule(url) {
  try {
    const host = new URL(url).hostname.replace(/^www\./, '');
    return HOST_RULES[host] ?? {};
  } catch {
    return {};
  }
}

// Throttling answers are retried before they count as a failure, so a busy host does not
// break the build. 4xx answers other than 403 and 429 are final: the link is wrong.
function isTransientStatus(status) {
  return status === 429 || status >= 500;
}

async function checkUrl(url) {
  const rule = hostRule(url);
  const attempts = 1 + (rule.retries ?? 1);
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const response = await fetch(url, {
        redirect: 'follow',
        headers: { 'user-agent': 'Mozilla/5.0 bat801-site-link-check' },
        signal: AbortSignal.timeout(rule.timeoutMs ?? TIMEOUT_MS),
      });
      if (response.ok) return;
      if (isBotBlocked(url, response.status)) {
        blocked.push(`${response.status} ${url} (bot protection)`);
        return;
      }
      if (isPendingUrl(url)) {
        pending.push(`${response.status} ${url}`);
        return;
      }
      // A throttling host may also answer 403, 429 or 5xx to bots. Only a real
      // "not found" answer proves the link is wrong.
      if (rule.throttled && (response.status === 403 || isTransientStatus(response.status))) {
        unverified.push(`${response.status} ${url}`);
        return;
      }
      if (isTransientStatus(response.status) && attempt < attempts) continue;
      // 429 says the host limited the checker, not that the link is wrong, so it never fails
      // the build; 5xx does, because the target itself is broken.
      if (response.status === 429) {
        unverified.push(`${response.status} ${url} (rate limited)`);
        return;
      }
      failures.push(`${response.status} ${url}`);
      return;
    } catch (error) {
      lastError = error;
    }
  }
  if (isPendingUrl(url)) {
    pending.push(`ERR ${url} ${lastError.message}`);
    return;
  }
  if (rule.throttled) {
    unverified.push(`TIMEOUT ${url} ${lastError.message}`);
    return;
  }
  failures.push(`ERR ${url} ${lastError.message}`);
}

if (!INTERNAL_ONLY) {
  const urls = [...external].sort();
  const throttled = urls.filter((url) => hostRule(url).throttled);
  const regular = urls.filter((url) => !hostRule(url).throttled);

  let cursor = 0;
  async function worker() {
    while (cursor < regular.length) {
      const url = regular[cursor++];
      await checkUrl(url);
    }
  }

  await Promise.all([
    ...Array.from({ length: CONCURRENCY }, worker),
    (async () => {
      for (const url of throttled) await checkUrl(url);
    })(),
  ]);
}

console.log(`HTML files:        ${htmlFiles.length}`);
console.log(`Internal targets:  ${internal.size}`);
console.log(`External links:    ${INTERNAL_ONLY ? 'skipped' : external.size}`);
console.log(`Broken internal:   ${broken.length}`);
console.log(`Missing anchors:   ${CHECK_ANCHORS ? missingAnchors.length : 'skipped'}`);
console.log(`Broken external:   ${INTERNAL_ONLY ? 'skipped' : failures.length}`);
console.log(`Blocked by cruft:  ${INTERNAL_ONLY ? 'skipped' : blocked.length}`);
console.log(`Unverified:        ${INTERNAL_ONLY ? 'skipped' : unverified.length}`);
console.log(`Pending deploy:    ${INTERNAL_ONLY ? 'skipped' : pending.length}`);

if (broken.length) console.log(`\nBroken internal links:\n${broken.join('\n')}`);
if (missingAnchors.length) console.log(`\nMissing anchors:\n${missingAnchors.join('\n')}`);
if (failures.length) {
  console.log(`\nBroken external links:\n${failures.join('\n')}`);
  for (const failure of failures) annotate('error', `Broken link: ${failure}`);
}
if (unverified.length) {
  console.log(
    `\nUnverified external links (host did not answer, check by hand):\n${unverified.join('\n')}`,
  );
  for (const item of unverified) annotate('warning', `Unverified link: ${item}`);
}
if (pending.length) {
  console.log(
    `\nOwn-origin links not live yet (expected before the first deploy):\n${pending.join('\n')}`,
  );
}

if (broken.length || missingAnchors.length || failures.length) process.exit(1);
console.log('\nLink check passed.');
