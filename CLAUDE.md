# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this repo is

Two unrelated things share the `gagneet/gagneet` repo (public on GitHub):

1. **GitHub profile README** (`README.md`): rendered on github.com/gagneet. `README_backup.md` is an older version.
2. **Personal website for gagneet.com** (`index.html`, `repository-lens.html`, `robots.txt`, `sitemap.xml`, `ads.txt`, `src/*.gif`). `index.html.bak` is the pre-redesign original, kept for reference. Don't edit it.

It also holds ops notes for the self-hosted server (`PM2_QUICK_REFERENCE.md`, `MAIL_SERVER_QUICK_REFERENCE.md`, `SSL_CERTIFICATE_INSTALLATION*.md`). They cover PM2 apps (healthapp on port 3002, hamees on 3009) and a Mailu mail server behind a Cloudflare tunnel. These are runbooks, not code.

There is no build, no package manager, no lint and no tests. To preview the site, open `index.html` or serve the folder (`python3 -m http.server`).

**Saving is deploying.** nginx on this server serves this folder directly as gagneet.com, so a saved edit is live at once, before any commit. Draft unfinished work outside the folder. Only `.md`, `.bak` and hidden files are blocked (in `/etc/nginx/sites-available/gagneet`); any other file saved here is public.

## Website architecture (`index.html`)

Everything is in one file: markup, a large inline `<style>` block and a small inline `<script>` at the end.

- **Styling** mixes the Tailwind Play CDN (`cdn.tailwindcss.com`) with hand-written CSS. Most of the design lives in the custom CSS, which uses CSS custom properties (`--bg-*`, `--text-*`, `--accent*`, `--border`, `--shadow-*`). Use these variables for new styles instead of hard-coded colours so both themes keep working.
- **Theming**: light is the default (`:root`). Dark mode means `data-theme="dark"` on `<html>`, and `[data-theme="dark"]` overrides the variables. A blocking script at the top of `<head>` reads `localStorage.theme` (falling back to `prefers-color-scheme`) so the page doesn't flash the wrong theme. The `#theme-toggle` handler at the bottom removes the attribute for light mode and saves the choice. Keep both scripts in step if you change how themes work.
- **Sections** are `<section id="about|projects|experience|contact">` plus a hero section. Nav links in the header and in `#mobile-nav` point to these ids.
- **Scroll reveal**: add the `.reveal` class to an element. An IntersectionObserver adds `.visible` when it scrolls into view.
- **SEO/ads**: the `<head>` has meta, canonical, Open Graph and JSON-LD (`application/ld+json`) person data, plus the AdSense script. `ads.txt` must keep the matching publisher id (`pub-1599099437795468`). If you change your title, role or positioning, update the JSON-LD and meta tags too, and bump `lastmod` in `sitemap.xml`.

### `repository-lens.html`

A standalone feature page for Repository Lens, linked from its project card and the footer in `index.html`. It doesn't use Tailwind. It has its own copy of the theme variables, the `<head>` theme script and the toggle handler, so change those in both files. The tool's source is private: don't add links to its repo, install steps or downloads. Its screenshots (`src/repository-lens-*.png`) and sample output come from an invented shop. Images are cached for a year, so give a replacement a new file name.

## CI

`.github/workflows/main.yml` runs daily, on push to `master` and on manual dispatch. It builds contribution-graph snake SVGs with `Platane/snk` and force-pushes them to the `output` branch, which the profile README uses. Don't commit to `output` by hand.
