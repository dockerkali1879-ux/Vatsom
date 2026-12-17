#!/usr/bin/env node
/**
 * Pre-Deploy Production Hostname & DNS Guard
 *
 * Prevents accidental removal of required Mortglay production custom domains
 * from `wrangler.toml`, which would cause Cloudflare Workers to delete live
 * DNS A/AAAA records and edge SSL certificates.
 */

import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const REQUIRED_PROD_HOSTNAMES = [
  'mortglay.com',
  'www.mortglay.com',
  'api.mortglay.com',
  'admin.mortglay.com'
];

const REQUIRED_PROD_VARS = [
  ['APP_ORIGIN', 'https://mortglay.com'],
  ['ADMIN_ORIGIN', 'https://admin.mortglay.com'],
  ['API_ORIGIN', 'https://api.mortglay.com'],
  ['COOKIE_DOMAIN', 'mortglay.com']
];

const wranglerPath = join(process.cwd(), 'wrangler.toml');
const raw = readFileSync(wranglerPath, 'utf8');

const prodIdx = raw.indexOf('[env.production]');
if (prodIdx === -1) {
  console.error('[verify-production-routes] FATAL: [env.production] block missing in wrangler.toml');
  process.exit(1);
}

const prodBlock = raw.slice(prodIdx);
const failures = [];

for (const host of REQUIRED_PROD_HOSTNAMES) {
  const routeRegex = new RegExp(
    `pattern\\s*=\\s*"${host.replace(/\./g, '\\.')}"\\s*,\\s*custom_domain\\s*=\\s*true`
  );
  if (!routeRegex.test(prodBlock)) {
    failures.push(`Missing required production custom_domain route for "${host}"`);
  }
}

for (const [key, expected] of REQUIRED_PROD_VARS) {
  const varRegex = new RegExp(`${key}\\s*=\\s*"${expected.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`);
  if (!varRegex.test(prodBlock)) {
    failures.push(`Missing or modified production var ${key} = "${expected}"`);
  }
}

if (failures.length > 0) {
  console.error('[verify-production-routes] BLOCKED DEPLOY — Production DNS protection failed:');
  for (const f of failures) {
    console.error(`  - ${f}`);
  }
  process.exit(1);
}

console.log(
  `[verify-production-routes] OK — All ${REQUIRED_PROD_HOSTNAMES.length} Mortglay production custom domains and origin vars verified.`
);
