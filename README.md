# StreamLanka

Travel articles about tourist attractions in Sri Lanka — built with [Astro](https://astro.build) and hosted on Cloudflare Pages at **https://streamlanka.com**.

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

## Deploying to Cloudflare Pages

### Option A — Git integration (recommended, auto-deploys on every push)

1. Push this folder to a GitHub or GitLab repository.
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → pick the repo.
3. Build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variable: `NODE_VERSION` = `22.23.4`
4. **Save and Deploy**. You'll get a `*.pages.dev` URL.

### Option B — Direct upload from your machine

```bash
npx wrangler login
npm run deploy     # builds and uploads dist/ to the "streamlanka" Pages project
```

### Connect the domain

1. Make sure `streamlanka.com` is added to your Cloudflare account (nameservers pointed to Cloudflare).
2. Pages project → **Custom domains** → add `streamlanka.com` and `www.streamlanka.com`.
3. To redirect `www` → apex, create a **Redirect Rule** (Rules → Redirect Rules) for hostname `www.streamlanka.com`
   → `https://streamlanka.com${path}` (301). Pages `_redirects` files can't do domain-level redirects.

Security and caching headers are set in `public/_headers`.
