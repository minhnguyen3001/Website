# Minh Nguyen: personal portfolio

The personal site of Hoang Minh Nguyen, a computer science (data science minor) student at DePaul University. It covers selected projects with case studies, research, experience, an interactive technical map, skills, education and contact.

## Stack

- Next.js 16 (App Router, every route prerendered), React 19, TypeScript
- Tailwind CSS 4, Schibsted Grotesk via `next/font`
- No animation or icon library: the hero is one `<canvas>` (marching-squares contour field), icons are inline SVG
- Playwright for end-to-end tests

## Run it

Requires Node.js 20.9+.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build
npm run lint
npx playwright test  # builds the Pages export under /Website/, serves it on :3100, runs desktop + mobile suites
```

Playwright needs Chromium once: `npx playwright install chromium`. Screenshots from the viewport sweep land in `e2e/screenshots/` (git-ignored).

## Editing content

| What | Where |
| --- | --- |
| Name, links, about text, experience, research, education, skills | `src/data/profile.ts` |
| Projects (cards, `/projects`, case studies, technical map) | `src/data/projects.ts`: add one object. `plain` and `facts` are the card text for non-technical readers |
| Resume | Replace `public/Minh_Nguyen_Resume.pdf` (or change `profile.resume`) |
| Project images, video, logos | `public/projects/`, referenced by `media` / `logo` |
| Project PDFs | `public/docs/` (built from `latex/`), referenced by `documents` |
| Colours, type scale | `src/app/globals.css` (`@theme`) |

A project with a `study` field gets a case-study page at `/projects/<slug>`; without it, it is listed but not linked.

## Deploy (GitHub Pages)

The site is a static export (`out/`). `.github/workflows/pages.yml` builds and publishes it on every push to `main`, at https://minhnguyen3001.github.io/Website/.

One-time setup in the repository: **Settings → Pages → Source: GitHub Actions**. GitHub Pages on a free account needs the repository to be public.

The build reads two variables (already set in the workflow):

| Variable | Value | Why |
| --- | --- | --- |
| `NEXT_PUBLIC_BASE_PATH` | `/Website` | The site lives under `/<repo>/`. Use `asset()` from `src/lib/site.ts` for any plain `<a>`, `<img>` or `<video>` path. |
| `NEXT_PUBLIC_SITE_URL` | `https://minhnguyen3001.github.io/Website` | Absolute URLs for Open Graph, canonical links and the sitemap. |

## Documents (LaTeX)

The PDFs in the project windows are typeset from `latex/` (poster, abstract, CovAgent slides, S&P 500 report via knitr, and discussion). Rebuild them with `sh latex/build.sh` (needs XeLaTeX and R), which copies the results into `public/docs/`.

## Project docs

`docs/CONTENT_AUDIT.md` (sources and gaps), `docs/PROJECT_INVENTORY.md` (project ranking), `docs/IMPLEMENTATION_PLAN.md` (design system and architecture). Working notes (`TODO.md`, `HANDOFF.md`) are kept locally and not committed.
