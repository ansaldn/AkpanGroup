# Akpan Holdings — Public Brand Site

The public, outward-facing website for the Akpan Holdings group (akpangroup.com).

**Public by design** — this repo can be public. It contains no entities register, ownership, accounts or financial data. All of that lives in the separate **private** `adminAkpanGroup` repo behind Cloudflare Access.

## What's here
```
index.html   single-file static site (light default + dark toggle, follows OS)
```

## Deploy (Cloudflare Pages)
1. Push this repo to GitHub (see below).
2. Cloudflare → **Workers & Pages → Create → Pages → Connect to Git** → this repo.
   - Framework preset: **None**. Build command: *(empty)*. Output directory: `/`.
3. Add custom domains: **akpangroup.com**, **www.akpangroup.com**, and **akpangroup.co.uk**.

Every push to `main` redeploys automatically.

> Keep the admin dashboard OFF this domain — akpangroup.com should only ever serve this public site.
