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
npx playwright test  # builds, serves on :3100, runs desktop + mobile suites
```

Playwright needs Chromium once: `npx playwright install chromium`. Screenshots from the viewport sweep land in `e2e/screenshots/` (git-ignored).

## Editing content

| What | Where |
| --- | --- |
| Name, links, about text, experience, research, education, skills | `src/data/profile.ts` |
| Projects (cards, `/projects`, case studies, technical map) | `src/data/projects.ts`: add one object. `plain` and `facts` are the card text for non-technical readers |
| Resume | Replace `public/Minh_Nguyen_Resume.pdf` (or change `profile.resume`) |
| Project images | `public/projects/`, referenced by `thumbnail` |
| Colours, type scale | `src/app/globals.css` (`@theme`) |

A project with a `study` field gets a case-study page at `/projects/<slug>`; without it, it is listed but not linked.

## Deploy (Vercel)

1. Import the repository in Vercel. The framework is detected; no build settings are needed.
2. Optional: set `NEXT_PUBLIC_SITE_URL` (e.g. `https://minhnguyen.dev`) once there is a custom domain. Without it, the Vercel production URL is used for Open Graph, sitemap and canonical URLs.
3. There are no secrets or other environment variables.

## Project docs

`docs/CONTENT_AUDIT.md` (sources and gaps), `docs/PROJECT_INVENTORY.md` (project ranking), `docs/IMPLEMENTATION_PLAN.md` (design system and architecture), `TODO.md`, `HANDOFF.md`.
