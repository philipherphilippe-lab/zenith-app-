import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { existsSync, createReadStream } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const DIST = join(ROOT, 'dist');
const PORT = Number(process.env.PORT || 3000);
const CACHE_TTL_MS = 15 * 60 * 1000;
const startedAt = Date.now();
const HISTORY_FILE = process.env.MONITOR_HISTORY_FILE || '/tmp/updatehub-connector-history.json';

const SOURCE_DEFINITIONS = {
  apple: {
    brand: 'Apple',
    url: 'https://support.apple.com/en-us/100100',
    parser: parseApple
  },
  samsung: {
    brand: 'Samsung',
    url: 'https://security.samsungmobile.com/securityUpdate.smsb',
    parser: parseSamsung
  },
  google: {
    brand: 'Google',
    url: 'https://support.google.com/pixelphone/thread/477214134/google-pixel-update-november-2026?hl=en',
    parser: parseGoogle
  }
};

const cache = new Map();

function stripHtml(input) {
  return input
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#x27;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function firstMatch(text, expression, fallback = '') {
  const match = text.match(expression);
  return match?.[1]?.trim() || fallback;
}

function isoDateFromText(text) {
  const matches = [...text.matchAll(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},\s+20\d{2}\b/gi)]
    .map((match) => new Date(match[0]))
    .filter((date) => !Number.isNaN(date.getTime()))
    .sort((a, b) => b.getTime() - a.getTime());
  return matches[0]?.toISOString().slice(0, 10) || null;
}

function cleanTitle(value) {
  return value.replace(/\s+/g, ' ').replace(/[|•].*$/, '').trim();
}

function baseUpdate(provider, title, version, publishedAt, summary, source) {
  return {
    id: `${provider}-${version.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`,
    brand: SOURCE_DEFINITIONS[provider].brand,
    title,
    version,
    publishedAt,
    summary,
    source,
    official: true,
    confidence: 'high'
  };
}

function parseApple(html, source) {
  const text = stripHtml(html);
  const version = firstMatch(text, /iPadOS\s+([0-9]+(?:\.[0-9]+)*)/i, 'version à confirmer');
  const publishedAt = isoDateFromText(text);
  const modelWindow = text.match(/iPad Pro[\s\S]{0,260}?iPad mini[^.]{0,120}/i)?.[0];
  return [baseUpdate(
    'apple',
    `iPadOS ${version}`,
    version,
    publishedAt,
    modelWindow ? `Publication Apple officielle. Appareils cités : ${modelWindow.slice(0, 220)}.` : 'Publication Apple officielle avec contenu de sécurité et appareils éligibles à vérifier.',
    source
  )];
}

function parseSamsung(html, source) {
  const text = stripHtml(html);
  const bulletin = text.match(/SMR-[A-Z]{3}-20\d{2}/i)?.[0].toUpperCase() || 'SMR à confirmer';
  const version = bulletin;
  const publishedAt = isoDateFromText(text);
  const severity = /Critical/i.test(text) ? 'correctifs critiques et élevés' : 'correctifs de sécurité';
  return [baseUpdate(
    'samsung',
    `Samsung Mobile Security Release ${bulletin}`,
    version,
    publishedAt,
    `Bulletin Samsung officiel avec ${severity}, patches Google/Samsung et périmètre par modèle.`,
    source
  )];
}

function parseGoogle(html, source) {
  const text = stripHtml(html);
  const monthYear = firstMatch(text, /Google Pixel Update\s*-\s*([A-Za-z]+\s+20\d{2})/i, 'publication à confirmer');
  const publishedAt = isoDateFromText(text);
  const title = cleanTitle(`Pixel Update ${monthYear}`);
  return [baseUpdate(
    'google',
    title,
    monthYear,
    publishedAt,
    'Publication Google officielle pour les appareils Pixel pris en charge, avec corrections et améliorations à vérifier par modèle.',
    source
  )];
}

async function fetchConnector(key) {
  const definition = SOURCE_DEFINITIONS[key];
  const previous = cache.get(key);
  const now = Date.now();
  if (previous && now - previous.fetchedAtMs < CACHE_TTL_MS) return previous.payload;

  try {
    const response = await fetch(definition.url, {
      headers: {
        accept: 'text/html,application/xhtml+xml',
        'user-agent': 'UpdateHub/0.1 official-feed-reader'
      },
      redirect: 'follow',
      signal: AbortSignal.timeout(15000)
    });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const html = await response.text();
    const updates = definition.parser(html, definition.url);
    const payload = {
      provider: key,
      brand: definition.brand,
      status: 'ok',
      source: definition.url,
      fetchedAt: new Date().toISOString(),
      cacheTtlSeconds: CACHE_TTL_MS / 1000,
      updates,
      error: null
    };
    cache.set(key, { fetchedAtMs: now, payload });
    return payload;
  } catch (error) {
    const payload = {
      provider: key,
      brand: definition.brand,
      status: 'error',
      source: definition.url,
      fetchedAt: new Date().toISOString(),
      cacheTtlSeconds: CACHE_TTL_MS / 1000,
      updates: [],
      error: error instanceof Error ? error.message : 'Erreur de récupération'
    };
    if (previous) return { ...previous.payload, status: 'stale', error: payload.error, fetchedAt: payload.fetchedAt };
    return payload;
  }
}

async function allFeeds() {
  const entries = await Promise.all(Object.keys(SOURCE_DEFINITIONS).map(fetchConnector));
  return {
    generatedAt: new Date().toISOString(),
    source: entries.some((entry) => entry.status === 'error') ? 'partial' : 'live',
    feeds: entries
  };
}

function parseDays(value) {
  const days = Number(value || 7);
  return Number.isFinite(days) ? Math.min(90, Math.max(1, Math.floor(days))) : 7;
}

async function readMonitorHistory() {
  try {
    const content = await readFile(HISTORY_FILE, 'utf8');
    const parsed = JSON.parse(content);
    return { source: 'file', history: Array.isArray(parsed) ? parsed.slice(-100) : [] };
  } catch {
    return { source: 'empty', history: [] };
  }
}

async function monitorHistory(days) {
  const result = await readMonitorHistory();
  const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
  const history = result.history.filter((snapshot) => {
    const timestamp = Date.parse(snapshot.checkedAt || '');
    return Number.isFinite(timestamp) && timestamp >= cutoff;
  });
  return { source: result.source, days, history };
}

function percentile(values, percentileValue) {
  if (!values.length) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.ceil((percentileValue / 100) * sorted.length) - 1);
  return Math.round(sorted[Math.max(0, index)] * 100) / 100;
}

async function monitorSummary(days) {
  const historyResult = await monitorHistory(days);
  const names = ['health', ...Object.keys(SOURCE_DEFINITIONS)];
  const connectors = Object.fromEntries(names.map((name) => {
    const checks = historyResult.history.flatMap((snapshot) => (snapshot.checks || []).filter((check) => check.name === name));
    const latencies = checks.map((check) => Number(check.latencyMs)).filter(Number.isFinite);
    const successful = checks.filter((check) => check.ok === true).length;
    return [name, {
      checks: checks.length,
      availability: checks.length ? Math.round((successful / checks.length) * 10000) / 100 : null,
      averageLatencyMs: latencies.length ? Math.round((latencies.reduce((sum, value) => sum + value, 0) / latencies.length) * 100) / 100 : null,
      p95LatencyMs: percentile(latencies, 95),
      failures: checks.length - successful
    }];
  }));
  return {
    source: historyResult.source,
    periodDays: days,
    samples: historyResult.history.length,
    from: historyResult.history[0]?.checkedAt || null,
    to: historyResult.history.at(-1)?.checkedAt || null,
    connectors
  };
}

function sendJson(response, statusCode, body) {
  const payload = JSON.stringify(body);
  response.writeHead(statusCode, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'access-control-allow-origin': '*'
  });
  response.end(payload);
}

function safeStaticPath(pathname) {
  const requested = pathname === '/' ? '/index.html' : pathname;
  const filePath = normalize(join(DIST, requested));
  return filePath.startsWith(`${DIST}${sep}`) ? filePath : null;
}

async function serveStatic(response, pathname) {
  const filePath = safeStaticPath(pathname);
  if (!filePath || !existsSync(filePath)) {
    const fallback = join(DIST, 'index.html');
    if (existsSync(fallback)) {
      response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' });
      createReadStream(fallback).pipe(response);
      return;
    }
    sendJson(response, 404, { error: 'Build introuvable. Lancez npm run build.' });
    return;
  }
  const contentTypes = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png' };
  response.writeHead(200, { 'content-type': contentTypes[extname(filePath)] || 'application/octet-stream' });
  createReadStream(filePath).pipe(response);
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
  if (request.method === 'OPTIONS') {
    response.writeHead(204, { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, OPTIONS', 'access-control-allow-headers': 'content-type' });
    response.end();
    return;
  }
  try {
    if (request.method !== 'GET') return sendJson(response, 405, { error: 'Méthode non autorisée' });
    if (url.pathname === '/api/health') {
      return sendJson(response, 200, { status: 'ok', service: 'updatehub-api', uptimeSeconds: Math.round((Date.now() - startedAt) / 1000), connectors: Object.keys(SOURCE_DEFINITIONS) });
    }
    if (url.pathname === '/api/monitor/history') return sendJson(response, 200, await monitorHistory(parseDays(url.searchParams.get('days'))));
    if (url.pathname === '/api/monitor/summary') return sendJson(response, 200, await monitorSummary(parseDays(url.searchParams.get('days'))));
    if (url.pathname === '/api/feeds') return sendJson(response, 200, await allFeeds());
    const feedMatch = url.pathname.match(/^\/api\/feeds\/([a-z-]+)$/);
    if (feedMatch && SOURCE_DEFINITIONS[feedMatch[1]]) return sendJson(response, 200, await fetchConnector(feedMatch[1]));
    if (url.pathname.startsWith('/api/')) return sendJson(response, 404, { error: 'Route API inconnue' });
    return serveStatic(response, url.pathname);
  } catch (error) {
    return sendJson(response, 500, { error: error instanceof Error ? error.message : 'Erreur interne' });
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`UpdateHub API listening on :${PORT}`);
});
