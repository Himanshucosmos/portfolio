// Sync garden content (articles, poetry, drawings/taste, log, drinks) from GitHub Issues into writing.json.
// Zero npm dependencies. Runs on Node 20+ with built-in fetch.

import { writeFile } from 'node:fs/promises';

const REPO = process.env.GITHUB_REPOSITORY || 'Himanshucosmos/portfolio';
const OWNER = 'Himanshucosmos';
const TOKEN = process.env.GITHUB_TOKEN || '';
const API = 'https://api.github.com';
const OUTPUT = new URL('../../writing.json', import.meta.url);

function labelNames(issue) {
  const labels = Array.isArray(issue && issue.labels) ? issue.labels : [];
  return labels
    .map((label) => (typeof label === 'string' ? label : (label && label.name) || ''))
    .map((name) => name.toLowerCase());
}

function isTrustedIssue(issue) {
  if (!issue || typeof issue !== 'object') return false;
  if (issue.pull_request) return false;
  if (issue.state !== 'open') return false;
  const login = (issue.user && issue.user.login) || '';
  return login.toLowerCase() === OWNER.toLowerCase();
}

function extractExcerpt(raw) {
  const body = String(raw || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  let excerpt = '';
  let rest = body;
  const commentMatch = body.match(/^\s*<!--\s*excerpt:\s*([\s\S]*?)-->\s*/i);
  if (commentMatch) {
    excerpt = commentMatch[1].trim();
    rest = body.slice(commentMatch[0].length);
  } else {
    const lineMatch = body.match(/^\s*excerpt:\s*(.+)\n?/i);
    if (lineMatch) {
      excerpt = lineMatch[1].trim();
      rest = body.slice(lineMatch[0].length);
    }
  }
  return { excerpt, body: rest };
}

function plainText(md) {
  return String(md || '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<img[^>]*>/gi, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[#>*_`~]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'untitled';
}

function dateISO(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

function dateLong(raw) {
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}

function normalizeLines(raw) {
  const lines = String(raw || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n').split('\n');
  while (lines.length && !lines[0].trim()) lines.shift();
  while (lines.length && !lines[lines.length - 1].trim()) lines.pop();
  return lines;
}

function isSafeHttpUrl(raw) {
  try {
    const u = new URL(String(raw || '').trim());
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch (e) {
    return false;
  }
}

function isSafeHttpsUrl(raw) {
  try {
    const u = new URL(String(raw || '').trim());
    return u.protocol === 'https:';
  } catch (e) {
    return false;
  }
}

function extractImageUrls(raw) {
  const text = String(raw || '');
  const urls = [];
  const seen = new Set();
  const addUrl = (u) => {
    const clean = String(u || '').trim().replace(/^<|>$/g, '');
    if (!isSafeHttpsUrl(clean)) return;
    if (seen.has(clean)) return;
    seen.add(clean);
    urls.push(clean);
  };

  for (const m of text.matchAll(/!\[[^\]]*\]\((https:\/\/[^)\s]+)\)/gi)) {
    addUrl(m[1]);
  }
  for (const m of text.matchAll(/<img[^>]+src=["'](https:\/\/[^"'\s]+)["'][^>]*>/gi)) {
    addUrl(m[1]);
  }
  return urls;
}

function extractLogEntry(issue) {
  const title = String(issue.title || '').trim();
  const body = String(issue.body || '').replace(/\r\n/g, '\n').replace(/\r/g, '\n');
  const links = [];
  const seenUrls = new Set();

  let remaining = body.replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/gi, (m, label, url) => {
    const clean = url.trim();
    if (isSafeHttpUrl(clean) && !seenUrls.has(clean)) {
      seenUrls.add(clean);
      links.push({ label: label.trim() || clean.replace(/^https?:\/\//i, ''), url: clean });
    }
    return '';
  });

  remaining = remaining.replace(/https?:\/\/[^\s)>\]"']+/gi, (url) => {
    const clean = url.replace(/[.,;!?]+$/, '').trim();
    if (isSafeHttpUrl(clean) && !seenUrls.has(clean)) {
      seenUrls.add(clean);
      const shortHost = clean.replace(/^https?:\/\/(www\.)?/i, '').split('/')[0];
      links.push({ label: shortHost || 'link', url: clean });
    }
    return '';
  });

  const note = plainText(remaining);
  return {
    id: `log-issue-${issue.number}`,
    number: issue.number,
    text: title || note || 'untitled entry',
    note: title && note ? note : '',
    links,
    date: dateISO(issue.created_at),
    dateISO: dateISO(issue.created_at),
    author: issue.user.login,
    state: issue.state,
    labels: labelNames(issue)
  };
}

function extractMediaMeta(raw) {
  const stripped = String(raw || '')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/<img[^>]*>/gi, '')
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .trim();
  const lines = stripped.split('\n').map((l) => l.trim()).filter(Boolean);
  let medium = '';
  const notes = [];
  for (const line of lines) {
    if (/^(medium|spec|venue)\s*:/i.test(line)) {
      medium = line.replace(/^(medium|spec|venue)\s*:\s*/i, '').trim();
    } else {
      notes.push(plainText(line));
    }
  }
  return { medium, note: notes.join(' ') };
}

async function apiGet(pathOrUrl) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'sync-writing-script' };
  if (TOKEN) headers.Authorization = `Bearer ${TOKEN}`;
  const fullUrl = pathOrUrl.startsWith('http') ? pathOrUrl : `${API}${pathOrUrl}`;
  const res = await fetch(fullUrl, { headers, signal: AbortSignal.timeout(15000) });
  if (!res.ok) throw new Error(`GET ${fullUrl} failed: ${res.status} ${res.statusText}`);
  const data = await res.json();
  return { data, link: res.headers.get('link') || '' };
}

async function fetchIssues(label) {
  const collected = [];
  let nextUrl = `/repos/${REPO}/issues?state=open&creator=${encodeURIComponent(OWNER)}&labels=${encodeURIComponent(label)}&per_page=100`;
  for (let page = 0; page < 10 && nextUrl; page++) {
    const { data, link } = await apiGet(nextUrl);
    if (Array.isArray(data)) collected.push(...data);
    const nextMatch = link.match(/<([^>]+)>;\s*rel="next"/i);
    nextUrl = nextMatch ? nextMatch[1] : '';
  }
  return collected;
}

function toArticle(issue) {
  const parts = extractExcerpt(issue.body || '');
  const excerpt = parts.excerpt
    ? plainText(parts.excerpt)
    : ((text) => (text.length <= 180 ? text : text.slice(0, 180).replace(/\s+\S*$/, '') + '...'))(plainText(parts.body));
  const title = String(issue.title || 'untitled').trim();
  const date = dateISO(issue.created_at);
  return {
    number: issue.number,
    title,
    date,
    dateISO: date,
    slug: `${slugify(title)}-${issue.number}`,
    excerpt,
    body: parts.body,
    author: issue.user.login,
    state: issue.state,
    labels: labelNames(issue)
  };
}

function toPoem(issue) {
  const title = String(issue.title || 'untitled').trim();
  return {
    number: issue.number,
    title,
    date: dateLong(issue.created_at),
    dateISO: dateISO(issue.created_at),
    slug: `${slugify(title)}-${issue.number}`,
    lines: normalizeLines(issue.body || ''),
    author: issue.user.login,
    state: issue.state,
    labels: labelNames(issue)
  };
}

function toTasteItems(issue) {
  const labels = labelNames(issue);
  const images = extractImageUrls(issue.body || '');
  if (!images.length) return [];
  const meta = extractMediaMeta(issue.body || '');
  const title = String(issue.title || 'untitled').trim();
  const category = labels.includes('drawing') ? 'Drawings' : 'Visual Taste';
  const d = dateISO(issue.created_at);
  return images.map((img, i) => ({
    id: `taste-issue-${issue.number}-${i + 1}`,
    number: issue.number,
    category,
    title: images.length > 1 ? `${title} (${i + 1})` : title,
    image: img,
    medium: meta.medium || (category === 'Drawings' ? 'sketchbook / hand-drawn' : 'curated reference'),
    date: d,
    dateISO: d,
    note: meta.note || '',
    author: issue.user.login,
    state: issue.state,
    labels
  }));
}

function toDrinkItems(issue) {
  const labels = labelNames(issue);
  const images = extractImageUrls(issue.body || '');
  if (!images.length) return [];
  const meta = extractMediaMeta(issue.body || '');
  const title = String(issue.title || 'nightshift pour').trim();
  const category = labels.includes('glassware')
    ? 'Glassware'
    : labels.includes('backbar')
      ? 'Backbar'
      : 'Nightshift';
  const d = dateISO(issue.created_at);
  return images.map((img, i) => ({
    id: `drink-issue-${issue.number}-${i + 1}`,
    number: issue.number,
    category,
    title: images.length > 1 ? `${title} (${i + 1})` : title,
    image: img,
    venue: 'bengaluru · nightshift',
    spec: meta.medium || 'house pour',
    dateISO: d,
    note: meta.note || '',
    author: issue.user.login,
    state: issue.state,
    labels
  }));
}

async function main() {
  const byNumber = new Map();
  const syncLabels = ['article', 'poem', 'drawing', 'taste', 'log', 'log-remove', 'drink'];

  for (const label of syncLabels) {
    const issues = await fetchIssues(label);
    for (const issue of issues) {
      if (!isTrustedIssue(issue)) continue;
      byNumber.set(issue.number, issue);
    }
  }

  const issues = Array.from(byNumber.values()).sort((a, b) => {
    const dc = dateISO(b.created_at).localeCompare(dateISO(a.created_at));
    return dc !== 0 ? dc : b.number - a.number;
  });

  const articles = [];
  const poetry = [];
  const taste = [];
  const log = [];
  const logRemoved = [];
  const drinks = [];

  for (const issue of issues) {
    const labels = labelNames(issue);
    if (labels.includes('article')) articles.push(toArticle(issue));
    if (labels.includes('poem')) poetry.push(toPoem(issue));
    if (labels.includes('drawing') || labels.includes('taste')) taste.push(...toTasteItems(issue));
    if (labels.includes('log')) log.push(extractLogEntry(issue));
    if (labels.includes('log-remove')) {
      normalizeLines(issue.body || '').forEach((line) => {
        const clean = line.replace(/^[-*]\s+/, '').trim().toLowerCase();
        if (clean) logRemoved.push(clean);
      });
    }
    if (labels.includes('drink')) drinks.push(...toDrinkItems(issue));
  }

  const payload = {
    articles,
    poetry,
    taste,
    log,
    logRemoved: Array.from(new Set(logRemoved)),
    drinks,
    updatedAt: new Date().toISOString()
  };

  await writeFile(OUTPUT, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  console.log(
    `Wrote writing.json: ${articles.length} articles, ${poetry.length} poems, ${taste.length} taste, ${log.length} log, ${drinks.length} drinks`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
