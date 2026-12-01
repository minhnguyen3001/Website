# Implementation plan

## Stack

- Next.js 16 (App Router, all routes prerendered), React 19, TypeScript, Tailwind CSS 4.
- No animation library: one canvas element and a few CSS transitions cover the motion budget.
- No icon library: lucide-react 1.x no longer ships GitHub/LinkedIn marks, and the site needs ~8 icons, so they are inline SVG in `src/components/icons.tsx`.
- Playwright for browser tests (`e2e/`).

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `night` | `#070D1A` | Page background — deep navy, not tinted black |
| `deep` | `#0E1628` | Raised surfaces |
| `rule` | `#1F2C45` | Hairlines, borders |
| `ink` | `#E7EBF3` | Primary text |
| `haze` | `#8D99B0` | Secondary text |
| `sodium` | `#F2B25C` | The single accent: links, focus, the highlighted contour |

- Type: Schibsted Grotesk for everything; scale 15 / 17 / 21 / 28 / 40 / 64–96 px. Sentence case. No all-caps eyebrows, no mono labels.
- Idea: a city at night from above. The hero is a slowly drifting contour field (terrain / data surface) drawn on a canvas, with one sodium-lit contour. Static when `prefers-reduced-motion` is set; paused when off screen.
- Layout: left-aligned editorial grid. On desktop each section title sits in a sticky left column; content on the right, max ~70ch.
- Featured work: varied rows, not a card grid. Ptah gets the large block.

## Information architecture

- `/` — Hero · About · Selected work · Research · Experience · Technical map · Skills · Education & activities · Contact
- `/projects` — all projects with a category filter
- `/projects/[slug]` — case study (problem, approach, architecture, contributions, results, honesty notes, links)
- `/Minh_Nguyen_Resume.pdf` — the resume, replaceable without code changes (path in `src/data/profile.ts`)

## Data

- `src/data/profile.ts` — identity, links, about copy, experience, research, education, skills.
- `src/data/projects.ts` — the project database; adding a project = adding one object.
- The technical map is derived from `projects.ts` (disciplines + technologies), so it stays in sync.

## Contact

No backend. A short form composes a `mailto:` link (opens the visitor's mail app with the message filled in) plus a copy-email button. Labelled as exactly that.

## Testing

Playwright: every route renders, nav anchors scroll, GitHub/LinkedIn/demo hrefs are correct, resume returns a PDF, project filter works, mailto is composed correctly, no console errors, no horizontal overflow at 390 / 768 / 1280 / 1680 px, screenshots saved to `e2e/screenshots/`.
