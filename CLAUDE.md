# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Two unrelated things share the `gagneet/gagneet` repo (public on GitHub):

1. **GitHub profile README** (`README.md`): rendered on github.com/gagneet. `README_backup.md` is an older version.
2. **Personal website for gagneet.com** (`index.html`, a page per product, `robots.txt`, `sitemap.xml`, `ads.txt`, `src/*.gif`). `index.html.bak` is the pre-redesign original, kept for reference. Don't edit it.

It also holds ops notes for the self-hosted server (`PM2_QUICK_REFERENCE.md`, `MAIL_SERVER_QUICK_REFERENCE.md`, `SSL_CERTIFICATE_INSTALLATION*.md`). They cover PM2 apps (healthapp on port 3002, hamees on 3009) and a Mailu mail server behind a Cloudflare tunnel. These are runbooks, not code.

There is no build, no package manager, no lint and no tests. To preview the site, open `index.html` or serve the folder (`python3 -m http.server`).

**Saving is deploying.** nginx on this server serves this folder directly as gagneet.com, so a saved edit is live at once, before any commit. Draft unfinished work outside the folder. Only `.md`, `.bak` and hidden files are blocked (in `/etc/nginx/sites-available/gagneet`); any other file saved here is public.

## Website architecture

Plain HTML pages with one shared stylesheet and one shared script. No Tailwind, no build step.

- **Pages**: `index.html` (leadership profile and product register) and one overview page per product: `strataos`, `aetherlearn`, `property-calculator`, `retirement-calculator`, `home-expenses`, `skillsapien`, `hamees-attire`, `healthcare-platform`, `repository-lens`, `lan-inspector`. `index.html` links only to overview pages. Only an overview page links to the live product or its public source.
- **Shared files are cached for a year**: `src/site-1.css`, `src/site-1.js` and every image. To change one, save it under a new name (`site-2.css`) and update every page.
- **Header and footer are repeated in every page**, so change them in all of them. The footer lists every product.
- **Theming**: light is the default (`:root`); `data-theme="dark"` on `<html>` overrides the variables. `site-1.js` loads in `<head>` without `defer`, so the right theme shows at once, and it also handles `#theme-toggle`. Use the CSS variables for new styles. An overview page sets its hero colour with `style="--hero:#..."`.
- **Claims must be true**: figures come from the product repositories (test counts, commits, AI co-author share). Check them again before changing them, and don't link to a private product. Hamees Attire and the healthcare app are often paused to save server resources: keep their links and the note that says so, even when they return 502.
- **SEO/ads**: each page has its own meta, canonical, Open Graph and JSON-LD. The AdSense script is only in `index.html`, and `ads.txt` must keep the matching publisher id (`pub-1599099437795468`). A new page needs an entry in `sitemap.xml`; bump `lastmod` when content changes.

**Repository Lens**: its source is private, so don't add links to its repo, install steps or downloads. Its screenshots and sample output come from an invented shop.

## CI

`.github/workflows/main.yml` runs daily, on push to `master` and on manual dispatch. It builds contribution-graph snake SVGs with `Platane/snk` and force-pushes them to the `output` branch, which the profile README uses. Don't commit to `output` by hand.
