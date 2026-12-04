# StreamLanka

Travel articles about tourist attractions in Sri Lanka — built with [Astro](https://astro.build) and hosted on Cloudflare at **https://streamlanka.com**.

## Local development

Requires Node.js 22.23.4+ (see `.nvmrc`).

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # type-check + build static site into dist/
npm run preview    # serve the built site locally
```

## Writing an article

Add a Markdown file to `src/content/attractions/`. The file name becomes the URL:
`galle-fort.md` → `https://streamlanka.com/attractions/galle-fort/`

```markdown
---
title: Galle Fort
description: Short summary (max 200 chars) — used on cards, search results and social shares.
pubDate: 2026-12-10
updatedDate: 2026-12-20          # optional
province: Southern               # Central, Eastern, North Central, Northern, North Western,
                                 # Sabaragamuwa, Southern, Uva, Western
district: Galle                  # optional
category: Heritage               # Heritage, Temple, Nature, Beach, Wildlife, Hill Country, City, Adventure
heroImage: ./images/galle-fort.jpg   # optional — put the image in src/content/attractions/images/
heroAlt: Galle lighthouse at sunset  # optional
bestTime: December to April      # optional
entryFee: Free                   # optional
tags: [unesco, colonial, beach]
featured: true                   # show in the homepage "Featured" row
draft: false                     # true = only visible in `npm run dev`
---

Your article in Markdown...
```

Images referenced in `heroImage` or in the article body (`![alt](./images/x.jpg)`) are automatically resized and converted to WebP at build time.

Province pages (`/provinces/<name>/`), the sitemap, RSS feed (`/rss.xml`) and SEO tags (Open Graph, JSON-LD) are generated automatically.

## Deploying to Cloudflare (Workers static assets)

`wrangler.jsonc` tells Cloudflare to serve the built `dist/` folder as static assets.

### Option A — Git integration (auto-deploys on every push to `main`)

Cloudflare dashboard → **Workers & Pages** → **Create** → **Import a repository** → `siyobit/streamlanka`:

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Preview command: `npx wrangler versions upload`
- Node version comes from `.nvmrc` (or set the build variable `NODE_VERSION` = `22.23.4`)

### Option B — Deploy from your machine

```bash
npx wrangler login
npm run deploy
```

### Connect the domain

1. Make sure `streamlanka.com` is added to your Cloudflare account (nameservers pointed to Cloudflare).
2. Worker → **Settings → Domains & Routes** → add `streamlanka.com` and `www.streamlanka.com`.
3. To redirect `www` → apex, create a **Redirect Rule** (Rules → Redirect Rules) for hostname `www.streamlanka.com`
   → `https://streamlanka.com${path}` (301).

Security and caching headers are set in `public/_headers`.
