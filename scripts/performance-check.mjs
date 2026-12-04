#!/usr/bin/env node

import { performance } from 'node:perf_hooks';

const baseUrl = (process.env.UPDATEHUB_BASE_URL || 'http://127.0.0.1:3000').replace(/\/$/, '');
const timeoutMs = Number(process.env.PERF_TIMEOUT_MS || 20000);
const iterations = Math.max(1, Number(process.env.PERF_ITERATIONS || 1));
const maxHealthMs = Number(process.env.PERF_MAX_HEALTH_MS || 5000);
const maxFeedMs = Number(process.env.PERF_MAX_FEED_MS || 15000);
const providers = ['apple', 'samsung', 'google'];

if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) throw new Error('PERF_TIMEOUT_MS doit être un nombre positif.');
if (!Number.isInteger(iterations) || iterations <= 0) throw new Error('PERF_ITERATIONS doit être un entier positif.');
if (!Number.isFinite(maxHealthMs) || maxHealthMs <= 0) throw new Error('PERF_MAX_HEALTH_MS doit être un nombre positif.');
if (!Number.isFinite(maxFeedMs) || maxFeedMs <= 0) throw new Error('PERF_MAX_FEED_MS doit être un nombre positif.');

function percentile(values, percentileValue) {
  const sorted = [...values].sort((a, b) => a - b);
  const index = Math.min(sorted.length - 1, Math.ceil((percentileValue / 100) * sorted.length) - 1);
  return sorted[Math.max(0, index)];
}

function round(value) {
  return Math.round(value * 100) / 100;
}

async function request(path, expected) {
  const startedAt = performance.now();
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${baseUrl}${path}`, {
      signal: controller.signal,
      headers: { accept: 'application/json' },
    });
    const latencyMs = performance.now() - startedAt;
    const raw = await response.text();
    let payload;
    try {
      payload = JSON.parse(raw);
    } catch {
      payload = null;
    }

    const schemaOk = expected(payload);
    return {
      path,
      ok: response.ok && schemaOk,
      httpStatus: response.status,
      latencyMs: round(latencyMs),
      schemaOk,
      error: response.ok ? (schemaOk ? null : 'Réponse JSON inattendue') : `HTTP ${response.status}`,
    };
  } catch (error) {
    return {
      path,
      ok: false,
      httpStatus: null,
      latencyMs: round(performance.now() - startedAt),
      schemaOk: false,
      error: error.name === 'AbortError' ? `Timeout après ${timeoutMs} ms` : error.message,
    };
  } finally {
    clearTimeout(timer);
  }
}

const checks = [
  {
    path: '/api/health',
    maxMs: maxHealthMs,
    expected: (payload) => payload?.status === 'ok' && Array.isArray(payload?.connectors),
  },
  ...providers.map((provider) => ({
    path: `/api/feeds/${provider}`,
    maxMs: maxFeedMs,
    expected: (payload) =>
      payload?.provider === provider &&
      typeof payload?.brand === 'string' &&
      typeof payload?.status === 'string' &&
      typeof payload?.source === 'string' &&
      typeof payload?.fetchedAt === 'string' &&
      Array.isArray(payload?.updates),
  })),
];

const samples = [];
for (let iteration = 1; iteration <= iterations; iteration += 1) {
  const results = await Promise.all(checks.map((check) => request(check.path, check.expected)));
  samples.push({ iteration, results });
}

const results = samples.flatMap(({ iteration, results: iterationResults }) =>
  iterationResults.map((result) => ({ ...result, iteration })),
);
const summaries = checks.map((check) => {
  const values = results.filter((result) => result.path === check.path);
  const latencies = values.map((result) => result.latencyMs);
  const failures = values.filter((result) => !result.ok || result.latencyMs > check.maxMs);
  return {
    path: check.path,
    requests: values.length,
    passed: failures.length === 0,
    minMs: round(Math.min(...latencies)),
    avgMs: round(latencies.reduce((sum, value) => sum + value, 0) / latencies.length),
    p95Ms: round(percentile(latencies, 95)),
    maxMs: round(Math.max(...latencies)),
    thresholdMs: check.maxMs,
    failures: failures.map(({ iteration, httpStatus, latencyMs, error }) => ({ iteration, httpStatus, latencyMs, error })),
  };
});

const report = {
  checkedAt: new Date().toISOString(),
  baseUrl,
  iterations,
  timeoutMs,
  thresholds: { healthMs: maxHealthMs, feedMs: maxFeedMs },
  passed: summaries.every((summary) => summary.passed),
  summaries,
};

console.log(JSON.stringify(report, null, 2));

if (!report.passed) {
  process.exitCode = 1;
}
