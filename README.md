# Akpan Holdings — Public Brand Site

The public, outward-facing website for the Akpan Holdings group (akpangroup.com).

**Public by design.** This repo can be public. It contains no entities register, ownership, accounts or financial data.

## What's here
```
index.html                 home page (light default + dark toggle, follows OS)
privacy.html               UK GDPR privacy notice (served at /privacy)
404.html                   not-found page
assets/                    site.css, site.js, theme-init.js (no inline JS/CSS, so the CSP can stay strict)
.well-known/security.txt   vulnerability disclosure contact (RFC 9116). Renew "Expires" before it lapses.
_headers                   security headers for static files
functions/_middleware.js   301s every other host to akpangroup.com and sets the same security headers
robots.txt, sitemap.xml    SEO
favicon.svg/.ico, apple-touch-icon.png, og-image.png
```

## Deploy (Cloudflare Pages)
1. Cloudflare → **Workers & Pages → Create → Pages → Connect to Git** → this repo.
   - Framework preset: **None**. Build command: *(empty)*. Output directory: `/`.
2. Add custom domains: **akpangroup.com**, **www.akpangroup.com**, **akpangroup.co.uk** and **www.akpangroup.co.uk**.
   Everything except `akpangroup.com` is redirected there by `functions/_middleware.js`.

Every push to `main` redeploys automatically.

## Rules
- **No inline `<script>` or `<style>`, and no `style=""` or `onclick=""` attributes.** The CSP blocks them. Put CSS in `assets/site.css` and JS in `assets/site.js`. (`application/ld+json` blocks are fine.)
- If you change a security header, change it in both `_headers` and `functions/_middleware.js`.
- HSTS is sent with `preload`. Once you're happy every subdomain serves HTTPS, submit the domain at hstspreload.org.

## Local preview
```bash
npx wrangler pages dev .
```
