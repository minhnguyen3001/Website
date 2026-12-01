# SEO audit: minhnguyen3001.github.io/Website

Audit date: 2026-12-01. Scope: technical SEO, indexing readiness and name search for **Hoang Minh Nguyen** (given names Hoang Minh, family name Nguyen; also known as Minh Nguyen). No redesign.

## Deployment facts (verified)

| Item | Value |
| --- | --- |
| Repository | `minhnguyen3001/Website` (public) |
| Deploy | GitHub Actions (`.github/workflows/pages.yml`) on every push to `main` |
| Build output | `out/` (Next.js static export) |
| Base path | `/Website` (`NEXT_PUBLIC_BASE_PATH`) |
| Canonical origin | `https://minhnguyen3001.github.io/Website` (`NEXT_PUBLIC_SITE_URL`) |
| Sitemap | https://minhnguyen3001.github.io/Website/sitemap.xml (200, `application/xml`) |
| robots.txt | https://minhnguyen3001.github.io/Website/robots.txt (200) |

**robots.txt note.** Search engines only read robots.txt at the host root, `https://minhnguyen3001.github.io/robots.txt`, which does not exist (404). A missing robots.txt means everything may be crawled, so nothing is blocked. The file under `/Website/` is harmless but is not read by Google, so **submit the sitemap in Search Console** (checklist below) instead of relying on robots.txt to announce it.

## Findings before this change

| # | Issue | Severity |
| --- | --- | --- |
| 1 | Home page had no canonical URL | High |
| 2 | Home title was only "Minh Nguyen": no full legal name, nothing descriptive | High |
| 3 | No structured data (JSON-LD) anywhere | High |
| 4 | Name shown as "Minh Nguyen" in heading, header and metadata; legal name only in the footer | Medium |
| 5 | `/projects/` inherited the home page's `og:url`, `og:title` and Twitter title (wrong share previews) | Medium |
| 6 | `/projects/` had no `<h1>` (section headings only) | Medium |
| 7 | Project pages had no `og:url` | Low |
| 8 | Link-preview image showed "Minh Nguyen" | Low |

Checked and already fine: every page had a unique title and a meta description; no `noindex` anywhere; every `<img>` had `alt`; sitemap URLs were correct and all returned 200; unknown URLs return a real 404; asset paths include `/Website/`; `lang="en"` set.

## Changes

- **Identity.** The site shows **Minh Nguyen** (header, heading, footer, titles, link previews). The legal name **Hoang Minh Nguyen** is in the Person structured data (`alternateName`, `givenName` "Hoang Minh", `familyName` "Nguyen") and in the home and projects meta descriptions, so searches for either form match.
- **Titles.** Home: `Minh Nguyen: Computer Science, DePaul University`. Other pages: `<page> | Minh Nguyen` (all unique).
  This replaces the earlier "name only" browser-tab title, because a descriptive title is a stronger search signal.
- **Descriptions.** Home and `/projects/` rewritten to state, accurately, who you are (DePaul computer science student, data science minor, Chicago) and the areas of your work (AI, machine learning, data science, software engineering, research). Project pages keep their plain-language summaries.
- **Canonical URLs** on every page, absolute, with the `/Website/` prefix and trailing slash, matching the sitemap exactly.
- **Robots meta** `index, follow` set explicitly.
- **Open Graph and Twitter/X.** Home is `og:type=profile` (with first and last name); every page now has its own `og:url`, title, description and image (2400×1260 preview with the logo, full name and address). Shared fields (site name, type, locale, default image) live in `src/lib/og.ts`, because Next.js replaces rather than merges a page's Open Graph with the layout's; without this, `/projects/` had no share image.
- **Structured data (JSON-LD) on the home page.** `Person`: name "Minh Nguyen", alternateName "Hoang Minh Nguyen", given and family name, site URL, photo, email, description, affiliation DePaul University, home location Chicago, knowsAbout (computer science, AI, machine learning, data science, software engineering, data visualization), and `sameAs` for GitHub and LinkedIn. `WebSite`: links to the Person as author. Everything comes from the resume and verified profiles; robotics is left out of `knowsAbout` because it is an interest, not yet documented work.
- **Headings.** `/projects/` now has one `<h1>` ("All projects"); every page has exactly one `<h1>`.
- **Alt text.** Portrait: "Minh Nguyen, computer science student at DePaul University".
- **Wording.** Skills label "AI and machine learning" is now "Artificial intelligence and machine learning", which is accurate and matches the search term.

Not changed on purpose: the removed intro sentence and About section stay removed (your earlier request), so the home page keeps its compact layout; your keywords already appear naturally in Education, Research, Experience, Skills and the project cards.

## Verification

Automated (Playwright, run against the exact GitHub Pages build under `/Website/`), all passing:

- Every page: title contains the name, titles are unique, description present, exactly one `<h1>`, canonical equals the page's own public URL, `og:url` equals canonical, no `noindex`, every image has `alt`.
- Home JSON-LD parses and contains the Person with the right names, `sameAs` (GitHub, LinkedIn) and DePaul affiliation.
- Every sitemap URL is a real page that returns 200, and the sitemap lists exactly the canonical pages.
- Every internal link on the home and projects pages returns 200.
- Plus the existing suite: routes, 404, resume download, project windows, documents, theme, layout at 390/768/1280/1680 px.

Manual:

- External links: all GitHub links and the Ptah demo return 200. LinkedIn returns 999 to automated checkers (its normal bot response); the URL is the one on your resume, so open it in a browser to confirm.
- Header fits on one line at 1024 px (the narrowest full-menu width) with the longer name.
- Production build (`npm run build`) succeeds.

To re-check the structured data yourself, paste the home URL into Google's **Rich Results Test** (search.google.com/test/rich-results) or the **Schema Markup Validator** (validator.schema.org).

## Google Search Console checklist (you do these; nothing has been submitted yet)

1. **Add the property.** Go to search.google.com/search-console, choose **Add property → URL prefix**, and enter `https://minhnguyen3001.github.io/Website/` exactly.
   (A *Domain* property is not possible for `github.io`.)
2. **Verify ownership.** Pick **HTML tag**. Google shows `<meta name="google-site-verification" content="XXXX" />`. Send me the `content` value; I will add it to the site metadata and deploy. Then click **Verify**.
   (Alternative: **HTML file** upload. Put the file Google gives you in `public/` and push.)
3. **Inspect the homepage.** Top search bar → paste `https://minhnguyen3001.github.io/Website/`.
4. **Test indexing is allowed.** Click **Test live URL**. Expect "URL is available to Google", indexing allowed, user-declared canonical = the same URL. Open **View tested page → Screenshot** to confirm it renders.
5. **Request indexing.** Click **Request indexing** (once; repeating does not speed it up).
6. **Submit the sitemap.** **Sitemaps** → enter `sitemap.xml` (Search Console prefixes the property URL) → **Submit**. Status should become "Success" with 7 discovered URLs.
7. **Monitor.** **Indexing → Pages** over the next days and weeks. "Discovered – currently not indexed" and "Crawled – currently not indexed" are normal for a new site at first.
8. **Diagnose problems.**
   - "Page with redirect": use the trailing-slash URL (`/Website/`, `/Website/projects/ptah/`).
   - "Alternate page with proper canonical tag": expected only for non-canonical variants (for example without the trailing slash).
   - "Duplicate, Google chose different canonical": check the page's canonical in **URL inspection**; tell me what it reports.
   - "Blocked by robots.txt" or "Excluded by noindex" should never appear; if they do, tell me.

Indexing usually takes days to a few weeks. Rankings for "Minh Nguyen" are competitive (common name); "Hoang Minh Nguyen" plus DePaul is far more distinctive. No ranking position is guaranteed.

## Cross-linking your profiles (manual)

Search engines connect an identity through consistent links between profiles. Recommended:

- **LinkedIn:** Contact info → Website → add `https://minhnguyen3001.github.io/Website/` (type: Portfolio). Keep the Featured link. Consider writing your name as "Hoang Minh Nguyen" or adding "Minh" as a nickname, so both forms match.
- **GitHub:** profile **Website** field → the site URL (the profile README already links to it).
- **Resume:** add the site URL to the contact line next to GitHub and LinkedIn, then replace `public/Minh_Nguyen_Resume.pdf` (I have not edited your resume).
- **DePaul profiles** (VIDA Lab page, Scholars Program page, CAURS listing), if any list you: ask for a link to the site. Links from university pages carry real authority.
