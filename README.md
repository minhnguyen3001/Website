# Minh Nguyen: personal portfolio

**Live site: https://minhnguyen3001.github.io/Website/**

[![Deploy to GitHub Pages](https://github.com/minhnguyen3001/Website/actions/workflows/pages.yml/badge.svg)](https://github.com/minhnguyen3001/Website/actions/workflows/pages.yml)

![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-0F172A?style=for-the-badge&logo=tailwindcss&logoColor=38BDF8)
![Playwright](https://img.shields.io/badge/Playwright-2EAD33?style=for-the-badge&logo=playwright&logoColor=white)
![GitHub Actions](https://img.shields.io/badge/GitHub_Actions-2088FF?style=for-the-badge&logo=githubactions&logoColor=white)
![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-222222?style=for-the-badge&logo=githubpages&logoColor=white)
![LaTeX](https://img.shields.io/badge/LaTeX-008080?style=for-the-badge&logo=latex&logoColor=white)
![R](https://img.shields.io/badge/R_%2B_knitr-276DC3?style=for-the-badge&logo=r&logoColor=white)

The personal site of Hoang Minh Nguyen, a computer science student (data science minor) at DePaul University: projects that open in detail windows, research, experience, education and skills, with a light/dark theme.

## Stack

- **Next.js 16** (App Router, static export) with **React 19** and **TypeScript**
- **Tailwind CSS 4**, Schibsted Grotesk via `next/font`; light and dark themes from one set of colour tokens
- Native `<dialog>` project windows; inline SVG icons; no animation or UI library
- **Playwright** end-to-end tests against the exact GitHub Pages build
- **GitHub Actions** builds and deploys to **GitHub Pages** on every push to `main`
- Project documents typeset in **LaTeX** (XeLaTeX); the S&P 500 report is generated with **R + knitr**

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
