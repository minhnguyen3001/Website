import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FileIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { ResumeLink } from "@/components/ResumeLink";
import { OpenProjectButton, ProjectGrid } from "@/components/ProjectCard";
import { Section, Tags } from "@/components/Section";
import { asset, siteUrl } from "@/lib/site";
import { education, experience, profile, research, skills } from "@/data/profile";
import { featured, getProject, projects } from "@/data/projects";

export const metadata: Metadata = { alternates: { canonical: `${siteUrl}/` } };

// Structured data for search engines. Facts only from profile.ts (resume and verified profiles).
const origin = new URL(siteUrl).origin;
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: profile.name,
      alternateName: profile.fullName,
      givenName: profile.givenName,
      familyName: profile.familyName,
      url: `${siteUrl}/`,
      image: `${origin}${asset("/minh-nguyen.jpg")}`,
      email: `mailto:${profile.email}`,
      description:
        "Computer science student at DePaul University with a minor in data science and undergraduate research experience in machine learning, data science and visualization.",
      affiliation: { "@type": "CollegeOrUniversity", name: education.school, url: "https://www.depaul.edu" },
      homeLocation: { "@type": "Place", name: "Chicago, Illinois" },
      knowsAbout: ["Computer science", "Artificial intelligence", "Machine learning", "Data science", "Software engineering", "Data visualization"],
      sameAs: [profile.github, profile.linkedin],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: `${siteUrl}/`,
      name: profile.name,
      alternateName: `${profile.fullName} portfolio`,
      author: { "@id": `${siteUrl}/#person` },
      inLanguage: "en",
    },
  ],
};

const bullet = "relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:size-1 before:rounded-full before:bg-haze";

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        // "<" escaped so the JSON can never close the script tag early.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      {/* Intro: photo, name, links */}
      <section className="mx-auto max-w-[68rem] px-6 pb-12 pt-28 sm:px-10 md:pb-16 md:pt-32 lg:px-16">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:gap-10">
          <div className="portrait-ring rise relative isolate shrink-0 rounded-full p-[6px]">
            <Image
              src={asset("/minh-nguyen.jpg")}
              alt={`${profile.name}, computer science student at DePaul University`}
              width={400}
              height={400}
              priority
              className="size-32 rounded-full object-cover ring-[3px] ring-night md:size-44"
            />
          </div>
          <div>
            <h1 className="bg-gradient-to-r from-sodium to-glow bg-clip-text pb-2 text-5xl font-semibold tracking-[-0.03em] text-transparent md:text-6xl">
              {profile.name}
            </h1>
            <ul className="rise mt-6 flex flex-wrap items-center gap-x-7 gap-y-3" style={{ "--d": "140ms" } as React.CSSProperties}>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-sodium transition-colors hover:text-ink">
                  <LinkedInIcon className="size-5" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-sodium transition-colors hover:text-ink">
                  <GitHubIcon className="size-5" /> GitHub
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2.5 text-sodium transition-colors hover:text-ink">
                  <MailIcon className="size-5" /> Email
                </a>
              </li>
              <li>
                <ResumeLink className="inline-flex items-center gap-2.5 text-sodium transition-colors hover:text-ink">
                  <FileIcon className="size-5" /> Resume
                </ResumeLink>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <Section id="projects" title="Projects">
        <ProjectGrid items={featured} />
        <Link href="/projects" className="link mt-6 inline-block text-ink">
          See all {projects.length} projects
        </Link>
      </Section>

      <Section id="research" title="Research">
        <div className="grid gap-4 lg:grid-cols-2">
          {research.map((r) => (
            <article key={r.title} className="spotlight flex flex-col rounded-xl border border-rule bg-deep/40 p-5 text-[0.95rem] leading-relaxed">
              <p className="text-sm text-haze">{r.dates}</p>
              <h3 className="mt-2 text-xl font-semibold leading-snug text-ink">{r.title}</h3>
              <p className="mt-1 text-sm text-haze">{r.program}</p>
              <p className="mt-5 text-ink/90">{r.question}</p>
              <p className="mt-4 text-haze">{r.outcome}</p>
              <details className="group mt-5">
                <summary className="cursor-pointer text-ink marker:text-sodium">Methods</summary>
                <ul className="mt-3 space-y-1.5 text-haze">
                  {r.methods.map((m) => (
                    <li key={m} className={bullet}>
                      {m}
                    </li>
                  ))}
                </ul>
                {r.collaborators && <p className="mt-3 text-sm text-haze">{r.collaborators}</p>}
              </details>
              {r.slug && getProject(r.slug) && (
                <div className="mt-auto pt-5">
                  <OpenProjectButton p={getProject(r.slug)!}>Project details</OpenProjectButton>
                </div>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="divide-y divide-rule border-y border-rule">
          {experience.map((r) => (
            <li key={r.title + r.start} className="grid gap-1 py-5 md:grid-cols-[10rem_1fr] md:gap-8">
              <p className="text-sm text-haze md:pt-1">
                {r.start} to {r.end}
              </p>
              <div>
                <h3 className="font-semibold text-ink">{r.title}</h3>
                <p className="text-haze">
                  {r.org}, {r.place}
                </p>
                <p className="mt-2 max-w-3xl text-[0.95rem] text-ink/85">{r.points[0]}</p>
                <details className="mt-3">
                  <summary className="cursor-pointer text-ink marker:text-sodium">More</summary>
                  <ul className="mt-3 max-w-3xl space-y-1.5 text-haze">
                    {r.points.slice(1).map((pt) => (
                      <li key={pt} className={bullet}>
                        {pt}
                      </li>
                    ))}
                  </ul>
                  <Tags items={r.tools} className="mt-4" />
                </details>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="education" title="Education">
        <article className="spotlight rounded-xl border border-rule bg-deep/40 p-5 text-[0.95rem] leading-relaxed sm:p-6">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-semibold text-ink">{education.school}</h3>
            <p className="text-haze">{education.graduation}</p>
          </div>
          <p className="mt-1 text-ink/90">
            {education.degree}, {education.minor.toLowerCase()}
          </p>
          <p className="text-haze">
            {education.place}. {education.honors.join(", ")}.
          </p>
          <div className="mt-6 grid gap-6 lg:grid-cols-2 lg:gap-10">
            <div>
              <h4 className="font-medium text-ink">Relevant coursework</h4>
              <Tags items={education.coursework} className="mt-3" />
            </div>
            <div>
              <h4 className="font-medium text-ink">Activities</h4>
              <ul className="mt-3 space-y-1.5">
                {education.activities.map((a) => (
                  <li key={a.name}>
                    <span className="text-ink">{a.name}</span>
                    <span className="text-haze">: {a.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </Section>

      <Section id="skills" title="Skills">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((s) => (
            <div key={s.group} className="spotlight rounded-xl border border-rule bg-deep/40 p-5">
              <h3 className="text-[0.95rem] font-medium text-ink">{s.group}</h3>
              <Tags items={s.items} className="mt-3" />
            </div>
          ))}
        </div>
      </Section>

    </>
  );
}
