# SolEarth Energy — Audit Summary

> Generated: 2026-12-08 | Project: `solearth-opation2` | Live URL: `https://solearthenergy.com.au/`

---

## 1. Overall Scores

| Category | Live Mobile | Live Desktop | Local Mobile (Before → After) | Local Desktop (Before → After) | Notes |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Performance** | 39 | 57 | 46 → **66** | 65 → **97** | LCP 5.9s → **3.6s** (mobile), 1.0s → **0.9s** (desktop); TBT 2,610ms → **1,040ms** (mobile), 1,200ms → **110ms** (desktop) |
| **Accessibility** | 79 | 84 | 84 | 89 | Contrast (`#f5a623`), 2 icon button names, form labels, heading skips, mobile tap targets |
| **Best Practices** | 96 | 96 | 92 | 92 | Local `console.error` from placeholder `VITE_WEB3FORMS_ACCESS_KEY` |
| **SEO** | 100 | 100 | 100 | 100 | 50/50 routes 200 OK, 0 broken links; `llms.txt` added, title/meta lengths & `/contact` H3 fixed |
| **Security** | — | — | **1 Critical, 9 High** (`npm audit`) | **0** Semgrep findings | Web3Forms key moved to `.env` + `botcheck` honeypot; `npm audit fix` & `vercel.json` headers pending |

---

## 2. Top 10 Fixes by Impact vs Effort

| # | Fix | Area | Impact | Effort | Status |
| :-: | :--- | :--- | :---: | :---: | :---: |
| 1 | Move hardcoded Web3Forms `access_key` to `VITE_WEB3FORMS_ACCESS_KEY` + add `botcheck` honeypot | Security | High | Low | **Done** |
| 2 | Lazy-load 15 below-the-fold sections in `HomeMain.tsx` + `Footer`/`ContactSection` in `App.tsx` | Performance | High | Low | **Done** |
| 3 | Disable initial `Preloader` overlay/6ms timer, gate `Lenis` to desktop, remove `gsap` from `Navbar.tsx` | Performance | High | Low | **Done** |
| 4 | Add `preload` for hero LCP image in `vite.config.ts` + `640w` mobile `srcSet` + `320px` logo (`logo-optimized.webp`) | Performance | High | Low | **Done** |
| 5 | Run `npm audit fix` to resolve 1 critical (`cross-spawn`) + 9 high (`vite`, `react-router`, `sharp`, `postcss`, `zod`, etc.) | Security | High | Low | **Pending** |
| 6 | Add HTTP security headers (`CSP`, `HSTS`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) in `vercel.json` | Security | High | Low | **Pending** |
| 7 | Fix `#f5a623` / white & `text-slate-400` contrast failures (`text-[#070E1A]` on `#f5a623`, `#B45309` on white) | Accessibility | High | Low | **Pending** |
| 8 | Add `aria-label` to `Navbar` icon buttons, `aria-hidden="true"` on `+` hotspot spans, and `htmlFor`/`id` on form controls | Accessibility | Medium | Low | **Pending** |
| 9 | Add `public/llms.txt`, shorten `index.html` `<title>` & `<meta name="description">`, fix `h2->h4` on `/contact` | SEO / AI | Medium | Low | **Done** |
| 10 | Enforce `min-h-[44px] min-w-[44px]` on mobile tap targets + add `response.ok` checks on form `fetch()` calls | UX / Security | Medium | Medium | **Pending** |

---

## 3. What's Already Fixed vs. What Needs Your Input

### Already Fixed in Repo
- **Web3Forms centralization & safety**: Created `src/config/web3forms.ts`, `.env`, `.env.example`, updated `.gitignore`, replaced hardcoded keys in all 8 form files, disabled submit when `VITE_WEB3FORMS_ACCESS_KEY` is missing/placeholder, and added `botcheck` honeypot.
- **Performance & CWV**: `HomeMain` bundle reduced from `132.84 kB` → `9.29 kB`; hero LCP preloaded with `640w` mobile `srcSet`; logo resized (`33 kB` → `6.62 kB`) with explicit `width`/`height`; `Lenis` & `Preloader` mobile overhead removed. Local Desktop Perf: **65 → 97**; Local Mobile Perf: **46 → 66**.
- **SEO & AI Visibility**: Added `public/llms.txt`, shortened `index.html` title/description to SERP limits, fixed `h2 -> h4` skip in `ContactFormSection.tsx`. Verified `npm run build` (49 prerendered routes + root).

### Needs Your Input / Action
1. **API Keys & Env Vars**:
   - Paste your real Web3Forms key into `.env` (`VITE_WEB3FORMS_ACCESS_KEY=...`) for local testing.
   - Add `VITE_WEB3FORMS_ACCESS_KEY` in **Vercel** Environment Variables before deploying.
   - **Key rotation**: The old Web3Forms key remains in git history (`b67311e`, `25a6454`). Rotate it in the Web3Forms dashboard and enable **domain restriction** (`solearthenergy.com.au`).
2. **Hosting / DNS / Headers**:
   - Approve adding security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`) to `vercel.json`.
   - Live TTFB was `900 ms` (`server-response-time` opportunity) — check Vercel edge caching / region settings.
3. **Client / Design Approvals**:
   - **Brand contrast**: Switching `#f5a623` buttons from white text to dark `#070E1A` text (and darkening amber text on white to `#B45309`) resolves WCAG AA contrast failures.
   - **Dependencies**: Approve running `npm audit fix` (updates `vite`, `react-router`, `sharp`, etc.) and re-testing build.

---

## 4. Artifact Index (`/audit-reports/`)
- Security: `npm-audit.json`, `gitleaks.json`, `semgrep.json`
- Performance & Lighthouse: `lighthouse-local-mobile.json`, `lighthouse-local-desktop.json`, `lighthouse-live-mobile.json`, `lighthouse-live-desktop.json`, `lighthouse-local-mobile-after.json`, `lighthouse-local-desktop-after.json`
- SEO & Crawl: `seo-crawl.txt`
- UX & Accessibility Screenshots: `screens/home-{375,768,1440}.png`, `screens/contact-{375,768,1440}.png`
