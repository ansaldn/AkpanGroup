// Runs in front of every request on the Cloudflare Pages project.
// 1. Sends every other hostname (www, .co.uk, the production *.pages.dev URL)
//    to https://akpangroup.com with a permanent redirect, keeping the path.
// 2. Sets the security headers on every response. They are also in /_headers,
//    which Cloudflare applies to static files if this function ever doesn't run.
//    Keep the two lists the same.

const CANONICAL_HOST = 'akpangroup.com';
const REDIRECT_HOSTS = new Set([
  'www.akpangroup.com',
  'akpangroup.co.uk',
  'www.akpangroup.co.uk',
]);
// Production pages.dev URL is "<project>.pages.dev". Preview deployments are
// "<hash>.<project>.pages.dev" and are left alone so previews still work.
const PAGES_PROD = /^[^.]+\.pages\.dev$/;

const SECURITY_HEADERS = {
  'Content-Security-Policy':
    "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self'; " +
    "font-src 'self'; manifest-src 'self'; connect-src 'self'; base-uri 'none'; " +
    "form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests",
  'Strict-Transport-Security': 'max-age=63072000; includeSubDomains; preload',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'DENY',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'accelerometer=(), camera=(), geolocation=(), gyroscope=(), magnetometer=(), ' +
    'microphone=(), payment=(), usb=(), interest-cohort=(), browsing-topics=()',
  'Cross-Origin-Opener-Policy': 'same-origin',
  'Cross-Origin-Resource-Policy': 'same-origin',
  'X-Permitted-Cross-Domain-Policies': 'none',
};

function withSecurityHeaders(response) {
  const res = new Response(response.body, response);
  for (const [k, v] of Object.entries(SECURITY_HEADERS)) res.headers.set(k, v);
  return res;
}

export async function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (REDIRECT_HOSTS.has(url.hostname) || PAGES_PROD.test(url.hostname)) {
    url.protocol = 'https:';
    url.hostname = CANONICAL_HOST;
    url.port = '';
    return withSecurityHeaders(
      new Response(null, { status: 301, headers: { Location: url.toString() } }),
    );
  }
  return withSecurityHeaders(await next());
}
