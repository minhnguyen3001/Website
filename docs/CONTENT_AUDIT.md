# Content audit

Audit date: 2026-12-01. Sources, in order of authority:

1. **Resume** — `public/Minh_Nguyen_Resume.pdf` (a copy of `~/Downloads/JOB APPLICATIONS/Minh_Nguyen_Resume.pdf`, 2 pages, last modified 2026-10-28). Primary source of truth.
2. **GitHub** — https://github.com/minhnguyen3001, 6 public repositories, all cloned and read (README, source tree, commit history, branches).
3. **LinkedIn** — https://www.linkedin.com/in/-minh-h-nguyen-/ (URL from the resume). Not inspected: LinkedIn requires sign-in for profile content, so nothing on the site is sourced from it. It is linked only.
4. **Working directory** — empty repository (no commits, an empty `README.md/` folder). No existing assets.

## Identity

| Field | Value | Source |
| --- | --- | --- |
| Name | Hoang Minh Nguyen (Minh Nguyen in GitHub repositories) | Resume, GitHub |
| Email | MNGUYE93@depaul.edu | Resume |
| Phone | On the resume; **deliberately not shown on the site** (only inside the downloadable PDF) | Resume |
| GitHub | github.com/minhnguyen3001 | Resume |
| LinkedIn | linkedin.com/in/-minh-h-nguyen- | Resume |
| Location | Chicago, IL (DePaul) | Resume |

## Education

- B.S. Computer Science, minor in Data Science, DePaul University, Chicago. Expected June 2027.
- Coursework: Data Structures, Algorithms, Database Systems, Object-Oriented Programming, Distributed Systems, Software Testing, Discrete Math, Computer Systems, Data Analysis and Regression.
- Honors: Dean's List.
- Organizations: Upsilon Pi Epsilon, VIDA Lab, Computer Science Society.
- GPA: not on the resume. **Not shown.**

## Experience (resume)

| Role | Organization | Dates |
| --- | --- | --- |
| Class Grader | DePaul University | Sept 2024 – present |
| Audit Intern | BDO, Ho Chi Minh City | Jul 2026 – Sept 2026 |
| VIDA Research Group member | DePaul University | Sept 2023 – Sept 2026 |
| Research Assistant, Motorola Solutions Foundation Scholars Program | DePaul University | Jan 2025 – Nov 2025 |

## Research outputs

- Poster at the Chicago Area Undergraduate Research Symposium (CAURS), 19 April 2025 (resume + SUHI_Synthetic README).
- Co-authors listed in the repository: Minh Nguyen, Ankita Mishra, Navika Maglani, Charmi Patel, Daniela Raicu, Kelly McCabe, Jacob Furst, Roselyne Tchoua.
- No journal or conference publications listed. **None claimed.**

## Skills (verified)

Resume: Python, Java, SQL, Scala, C, R, Assembly; Pandas, NumPy, Matplotlib, Django, Django REST Framework, JWT, SQLite 3, LLMs, BERT, scikit-learn, Plotly, Excel, VTK, trame, Linux, UTM, Git/GitHub, SAS.
GitHub adds evidence of: TypeScript, React, three.js/WebGL, Web Workers, Vite, Playwright, GitHub Actions (Ptah); MongoDB, Vue 3, Dask (Neurobazaar); R modelling with K-means, PCA, decision trees, random forests (S&P 500); Model Context Protocol, JUnit/Mockito/JaCoCo (testing tool, documented only).

Skill levels or percentages: none exist in the sources, none shown.

## Gaps (need Minh's input)

- **Headshot / photo** — none provided. Site works without one.
- **LinkedIn content** — inaccessible without sign-in; confirm nothing there contradicts the resume.
- **Watering system and Seoul bike projects** — on the resume, no public repository. Shown without repo links. Add links in `src/data/projects.ts` if code is published.
- **Testing-tool source code** — the public repository (all four branches) holds only docs and a slide deck. Shown with that caveat.
- **JWT authentication server (VIDA)** — described on the resume; not in the public Neurobazaar snapshot. Shown as resume-sourced.
- **Research supervisor names** — not stated as "supervisor" anywhere; the site lists co-authors instead.
- **Custom domain** — none. `NEXT_PUBLIC_SITE_URL` must be set at deploy time for correct Open Graph URLs.
- **Interests outside technology** — none in the sources. The "Beyond technology" section was folded into Education as campus activities rather than invented.
