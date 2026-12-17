#!/usr/bin/env node
/**
 * Mortglay External Availability & End-to-End Health Probe
 *
 * Verifies:
 *  1. DNS A & AAAA resolution for mortglay.com, www.mortglay.com, api.mortglay.com, admin.mortglay.com
 *  2. HTTPS storefront homepage (200 OK + "MORTGLAY" content check)
 *  3. Canonical www -> apex 301 redirect
 *  4. API health endpoint (/api/v1/health)
 *  5. Public Products API (/api/v1/products -> 200 OK + valid non-empty JSON catalogue)
 *  6. Admin Portal origin (admin.mortglay.com -> 200 OK)
 *  7. Critical storefront image assets (origami/mortglay_lockup.png, origami/mortglay_sword.png)
 */

import dns from 'node:dns/promises';

const TIMEOUT_MS = 10_000;
const results = [];

async function runCheck(name, fn) {
  const start = Date.now();
  try {
    const detail = await fn();
    results.push({ name, ok: true, ms: Date.now() - start, detail });
  } catch (err) {
    results.push({
      name,
      ok: false,
      ms: Date.now() - start,
      detail: err instanceof Error ? err.message : String(err)
    });
  }
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

for (const host of ['mortglay.com', 'www.mortglay.com', 'api.mortglay.com', 'admin.mortglay.com']) {
  await runCheck(`DNS A/AAAA: ${host}`, async () => {
    const [v4, v6] = await Promise.all([
      dns.resolve4(host),
      dns.resolve6(host).catch(() => [])
    ]);
    if (!v4.length) throw new Error('No IPv4 A records returned');
    return `A=[${v4.join(', ')}] AAAA=${v6.length}`;
  });
}

await runCheck('HTTPS Storefront: https://mortglay.com', async () => {
  const res = await fetchWithTimeout('https://mortglay.com');
  if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
  const html = await res.text();
  if (!html.includes('MORTGLAY')) throw new Error('Storefront HTML missing MORTGLAY marker');
  return `200 OK (${html.length} bytes)`;
});

await runCheck('Canonical Redirect: https://www.mortglay.com', async () => {
  const res = await fetchWithTimeout('https://www.mortglay.com', { redirect: 'manual' });
  if (res.status !== 301) throw new Error(`Expected 301, got ${res.status}`);
  const loc = res.headers.get('location') || '';
  if (!loc.startsWith('https://mortglay.com')) throw new Error(`Unexpected Location: ${loc}`);
  return `301 -> ${loc}`;
});

await runCheck('API Health: https://api.mortglay.com/api/v1/health', async () => {
  const res = await fetchWithTimeout('https://api.mortglay.com/api/v1/health');
  if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
  const json = await res.json();
  if (!json.success) throw new Error('Health response success !== true');
  return `status=${json.data?.status} db=${json.data?.checks?.database ?? json.data?.databaseConfigured}`;
});

await runCheck('Products API: https://api.mortglay.com/api/v1/products', async () => {
  const res = await fetchWithTimeout('https://api.mortglay.com/api/v1/products');
  if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
  const json = await res.json();
  if (!json.success || !Array.isArray(json.data) || json.data.length === 0) {
    throw new Error('Products API returned empty or invalid payload');
  }
  const mode = res.headers.get('x-mortglay-catalogue-mode') || 'unknown';
  return `200 OK (${json.data.length} products, mode=${mode})`;
});

await runCheck('Admin Portal: https://admin.mortglay.com', async () => {
  const res = await fetchWithTimeout('https://admin.mortglay.com');
  if (res.status !== 200 && res.status !== 302 && res.status !== 401 && res.status !== 403) {
    throw new Error(`Unexpected status ${res.status}`);
  }
  return `HTTP ${res.status}`;
});

for (const asset of ['/origami/mortglay_lockup.png', '/origami/mortglay_sword.png']) {
  await runCheck(`Asset: https://mortglay.com${asset}`, async () => {
    const res = await fetchWithTimeout(`https://mortglay.com${asset}`, { method: 'HEAD' });
    if (res.status !== 200) throw new Error(`Expected 200, got ${res.status}`);
    const ct = res.headers.get('content-type') || '';
    if (!ct.includes('image/')) throw new Error(`Unexpected content-type: ${ct}`);
    return `200 OK (${ct})`;
  });
}

let failed = 0;
for (const r of results) {
  const mark = r.ok ? 'PASS' : 'FAIL';
  if (!r.ok) failed++;
  console.log(`[${mark}] ${r.name} (${r.ms}ms) — ${r.detail}`);
}

if (failed > 0) {
  console.error(`\nAvailability check FAILED (${failed}/${results.length} checks failed).`);
  process.exit(1);
}
console.log(`\nAvailability check PASSED (${results.length}/${results.length} checks healthy).`);
