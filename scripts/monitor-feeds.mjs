import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';

const baseUrl = (process.env.UPDATEHUB_BASE_URL || 'http://127.0.0.1:3000').replace(/\/$/, '');
const stateFile = process.env.MONITOR_STATE_FILE || '/tmp/updatehub-monitor-state.json';
const historyFile = process.env.MONITOR_HISTORY_FILE || '/tmp/updatehub-connector-history.json';
const timeoutMs = Number(process.env.MONITOR_TIMEOUT_MS || 15000);
const providers = ['apple', 'samsung', 'google'];

function isoNow() {
  return new Date().toISOString();
}

async function fetchJson(path) {
  const startedAt = performance.now();
  const response = await fetch(`${baseUrl}${path}`, {
    headers: { accept: 'application/json', 'user-agent': 'UpdateHub-monitor/1.0' },
    signal: AbortSignal.timeout(timeoutMs)
  });
  const text = await response.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    body = { raw: text.slice(0, 300) };
  }
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return { body, latencyMs: Math.round((performance.now() - startedAt) * 100) / 100 };
}

async function check() {
  const result = { checkedAt: isoNow(), baseUrl, healthy: true, checks: [] };
  try {
    const { body: health, latencyMs } = await fetchJson('/api/health');
    const ok = health.status === 'ok';
    result.checks.push({ name: 'health', ok, latencyMs, detail: ok ? 'API opérationnelle' : `status=${health.status}` });
    if (!ok) result.healthy = false;
  } catch (error) {
    result.healthy = false;
    result.checks.push({ name: 'health', ok: false, latencyMs: null, detail: error.message });
  }

  for (const provider of providers) {
    try {
      const { body: payload, latencyMs } = await fetchJson(`/api/feeds/${provider}`);
      const ok = payload.provider === provider && payload.status === 'ok' && Array.isArray(payload.updates);
      const latest = payload.updates?.[0];
      result.checks.push({
        name: provider,
        ok,
        latencyMs,
        detail: ok ? `${payload.brand}: ${latest?.version || 'publication reçue'}` : `status=${payload.status || 'inconnu'}`
      });
      if (!ok) result.healthy = false;
    } catch (error) {
      result.healthy = false;
      result.checks.push({ name: provider, ok: false, latencyMs: null, detail: error.message });
    }
  }
  return result;
}

async function readState() {
  try {
    return JSON.parse(await readFile(stateFile, 'utf8'));
  } catch {
    return { lastHealthy: null, lastAlertAt: null };
  }
}

async function writeState(state) {
  await mkdir(dirname(stateFile), { recursive: true });
  await writeFile(stateFile, JSON.stringify(state, null, 2));
}

async function appendHistory(snapshot) {
  let history = [];
  try {
    history = JSON.parse(await readFile(historyFile, 'utf8'));
    if (!Array.isArray(history)) history = [];
  } catch {
    history = [];
  }
  history.push(snapshot);
  await mkdir(dirname(historyFile), { recursive: true });
  await writeFile(historyFile, JSON.stringify(history.slice(-100), null, 2));
}

function changedState(previous, current) {
  if (previous.lastHealthy === null) return process.env.ALERT_ON_FIRST_RUN === 'true' ? (current ? 'recovered' : 'down') : null;
  if (previous.lastHealthy === true && current === false) return 'down';
  if (previous.lastHealthy === false && current === true) return 'recovered';
  return null;
}

function notificationText(event, result) {
  const failed = result.checks.filter((check) => !check.ok);
  const title = event === 'down' ? 'UpdateHub : connecteur indisponible' : 'UpdateHub : connecteurs rétablis';
  const lines = result.checks.map((check) => `${check.ok ? 'OK' : 'FAIL'} ${check.name}: ${check.detail}`);
  return { title, text: `${title}\nURL: ${result.baseUrl}\nVérifié: ${result.checkedAt}\n${lines.join('\n')}${failed.length ? `\nÉchecs: ${failed.length}` : ''}` };
}

async function sendWebhook(message, event, result) {
  const url = process.env.ALERT_WEBHOOK_URL;
  if (!url) return false;
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ event, service: 'UpdateHub', status: result.healthy ? 'healthy' : 'down', checkedAt: result.checkedAt, baseUrl: result.baseUrl, checks: result.checks, text: message.text }),
    signal: AbortSignal.timeout(timeoutMs)
  });
  if (!response.ok) throw new Error(`Webhook HTTP ${response.status}`);
  return true;
}

async function sendEmail(message, event, result) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ALERT_EMAIL_TO;
  const from = process.env.ALERT_EMAIL_FROM;
  if (!apiKey || !to || !from) return false;
  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${apiKey}`, 'content-type': 'application/json' },
    body: JSON.stringify({ from, to: [to], subject: message.title, text: message.text, tags: [{ name: 'event', value: event }, { name: 'healthy', value: String(result.healthy) }] }),
    signal: AbortSignal.timeout(timeoutMs)
  });
  if (!response.ok) throw new Error(`Email API HTTP ${response.status}`);
  return true;
}

const result = await check();
const previous = await readState();
const event = changedState(previous, result.healthy);
let notifications = 0;

if (event) {
  const message = notificationText(event, result);
  for (const sender of [sendWebhook, sendEmail]) {
    try {
      if (await sender(message, event, result)) notifications += 1;
    } catch (error) {
      console.error(`Notification ${sender.name} failed: ${error.message}`);
    }
  }
}

await writeState({ lastHealthy: result.healthy, lastCheckedAt: result.checkedAt, lastAlertAt: event ? result.checkedAt : previous.lastAlertAt, lastEvent: event, notifications });
await appendHistory({ ...result, event });
console.log(JSON.stringify({ ...result, event, notifications }));
process.exitCode = result.healthy ? 0 : 1;
