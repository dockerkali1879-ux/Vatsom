import { formatErrorResponse } from './errors';
import { ApiSuccessResponse, Env } from './types';

export function getAllowedOrigins(env: Env): Set<string> {
  const rawList = [
    env.APP_ORIGIN || 'http://localhost:8787',
    env.ADMIN_ORIGIN || '',
    env.API_ORIGIN || ''
  ];
  const allowed = new Set<string>();
  for (const item of rawList) {
    for (const part of item.split(',')) {
      const trimmed = part.trim().replace(/\/+$/, '');
      if (trimmed && trimmed !== '*' && (trimmed.startsWith('https://') || trimmed.startsWith('http://'))) {
        allowed.add(trimmed);
      }
    }
  }
  return allowed;
}

export function buildSecurityHeaders(env: Env, requestOrigin?: string | null): Record<string, string> {
  const allowedOrigins = getAllowedOrigins(env);
  const apiOriginClean = (env.API_ORIGIN || '').trim().replace(/\/+$/, '');
  const connectSrcApi =
    apiOriginClean && (apiOriginClean.startsWith('https://') || apiOriginClean.startsWith('http://'))
      ? ` ${apiOriginClean}`
      : '';

  const headers: Record<string, string> = {
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
    'Cross-Origin-Opener-Policy': 'same-origin-allow-popups',
    // CSP compatible with existing Mortglay frontend (Tailwind, Lenis, Three.js r128, Google Fonts, FontAwesome, Google Identity Services, Turnstile, Google Tag)
    'Content-Security-Policy': [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://cdn.tailwindcss.com https://unpkg.com https://cdnjs.cloudflare.com https://accounts.google.com https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com https://ssl.google-analytics.com",
      "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com https://cdnjs.cloudflare.com https://accounts.google.com",
      "font-src 'self' https://fonts.gstatic.com https://cdnjs.cloudflare.com data:",
      "img-src 'self' data: blob: https:",
      "frame-src https://accounts.google.com https://challenges.cloudflare.com https://www.googletagmanager.com",
      `connect-src 'self'${connectSrcApi} https://accounts.google.com https://challenges.cloudflare.com https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://stats.g.doubleclick.net`
    ].join('; ')
  };

  // Enable HSTS only after HTTPS has been verified (opt-in via ENABLE_HSTS="true"),
  // and never emit includeSubDomains or preload prematurely.
  if (env.ENVIRONMENT === 'production' && env.ENABLE_HSTS === 'true') {
    headers['Strict-Transport-Security'] = 'max-age=31536000';
  }

  const normalizedReqOrigin = requestOrigin?.trim().replace(/\/+$/, '');
  if (normalizedReqOrigin && allowedOrigins.has(normalizedReqOrigin)) {
    headers['Access-Control-Allow-Origin'] = normalizedReqOrigin;
    headers['Access-Control-Allow-Credentials'] = 'true';
    headers['Vary'] = 'Origin';
  }

  return headers;
}

export function jsonSuccess<T>(
  data: T,
  env: Env,
  options?: {
    status?: number;
    meta?: Record<string, unknown>;
    headers?: Record<string, string>;
    cacheControl?: string;
    requestOrigin?: string | null;
  }
): Response {
  const payload: ApiSuccessResponse<T> = {
    success: true,
    data,
    ...(options?.meta ? { meta: options.meta } : {})
  };

  const secHeaders = buildSecurityHeaders(env, options?.requestOrigin);
  return new Response(JSON.stringify(payload), {
    status: options?.status ?? 200,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': options?.cacheControl ?? 'no-store, no-cache, must-revalidate, private',
      ...secHeaders,
      ...(options?.headers ?? {})
    }
  });
}

export function jsonError(
  err: unknown,
  env: Env,
  requestId: string,
  requestOrigin?: string | null
): Response {
  const formatted = formatErrorResponse(err, requestId);
  const secHeaders = buildSecurityHeaders(env, requestOrigin);

  return new Response(JSON.stringify(formatted.body), {
    status: formatted.status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, private',
      ...secHeaders,
      ...(formatted.headers ?? {})
    }
  });
}

