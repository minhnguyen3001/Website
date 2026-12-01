import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { ContourField } from "@/components/ContourField";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { ProjectGrid } from "@/components/ProjectCard";
import { Section, Tags } from "@/components/Section";
import { about, education, experience, profile, research, skills } from "@/data/profile";
import { featured, projects } from "@/data/projects";

const bullet = "relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:size-1 before:rounded-full before:bg-haze";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[88svh] items-end overflow-hidden pt-28 md:pt-32">
        <ContourField className="absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_right,transparent_0%,black_45%)] max-md:[mask-image:linear-gradient(to_bottom,black_0%,transparent_75%)] max-md:opacity-70" />
        <div className="mx-auto w-full max-w-[90rem] px-5 pb-16 sm:px-8 md:pb-24 lg:px-12">
          <p className="text-haze">{profile.fullName}, computer science at DePaul University</p>
          <h1 className="mt-5 max-w-[11ch] text-display font-semibold text-ink">{profile.headline}</h1>
          <p className="mt-8 max-w-[38rem] text-[1.0625rem] text-ink/85 sm:text-lg md:text-xl md:leading-relaxed">{profile.subhead}</p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="#projects" className="rounded-full bg-sodium px-6 py-3 font-medium text-night transition-opacity hover:opacity-90">
              Explore projects
            </Link>
            <a
              href={profile.resume}
              download
              className="inline-flex items-center gap-2 rounded-full border border-rule px-6 py-3 text-ink transition-colors hover:border-sodium"
            >
              <DownloadIcon className="size-4" /> Download resume
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="p-2.5 text-haze transition-colors hover:text-ink">
                <GitHubIcon className="size-5" />
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="p-2.5 text-haze transition-colors hover:text-ink">
                <LinkedInIcon className="size-5" />
              </a>
              <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`} className="p-2.5 text-haze transition-colors hover:text-ink">
                <MailIcon className="size-5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <Section id="projects" title="Projects" intro="Click any project for the full story: the problem, how it works, results and source code.">
        <ProjectGrid items={featured} />
        <Link href="/projects" className="link mt-8 inline-block text-ink">
          See all {projects.length} projects
        </Link>
      </Section>

      <Section id="research" title="Research" intro="Undergraduate research at DePaul University.">
        <div className="grid gap-5 lg:grid-cols-2">
          {research.map((r) => (
            <article key={r.title} className="flex flex-col rounded-2xl border border-rule p-7">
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
              {r.slug && (
                <Link href={`/projects/${r.slug}`} className="link mt-auto pt-5 text-ink">
                  Project details
                </Link>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="divide-y divide-rule border-y border-rule">
          {experience.map((r) => (
            <li key={r.title + r.start} className="grid gap-2 py-6 md:grid-cols-[11rem_1fr] md:gap-8">
              <p className="text-sm text-haze md:pt-1">
                {r.start} to {r.end}
              </p>
              <div>
                <h3 className="text-lg font-semibold text-ink">{r.title}</h3>
                <p className="text-haze">
                  {r.org}, {r.place}
                </p>
                <p className="mt-3 max-w-3xl text-ink/85">{r.points[0]}</p>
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

      <Section id="about" title="About">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-[40rem] space-y-5 text-ink/90">
            {about.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          <div className="space-y-10">
            <div>
              <h3 className="text-lg font-semibold text-ink">{education.school}</h3>
              <p className="text-ink/90">
                {education.degree}, {education.minor.toLowerCase()}
              </p>
              <p className="text-haze">
                {education.graduation}. {education.honors.join(", ")}. Member of {education.activities.map((a) => a.name).join(", ")}.
              </p>
              <details className="mt-3">
                <summary className="cursor-pointer text-ink marker:text-sodium">Relevant coursework</summary>
                <Tags items={education.coursework} className="mt-3" />
              </details>
            </div>
            <dl className="space-y-4">
              {skills.map((s) => (
                <div key={s.group} className="grid gap-2 sm:grid-cols-[11rem_1fr]">
                  <dt className="text-ink">{s.group}</dt>
                  <dd className="text-haze">{s.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      <Section id="contact" title="Contact" intro="Open to internships, research collaborations and graduate-school conversations.">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <a href={`mailto:${profile.email}`} className="link break-all text-2xl text-ink md:text-3xl">
              {profile.email}
            </a>
            <ul className="mt-8 space-y-4">
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-haze hover:text-ink">
                  <GitHubIcon /> github.com/{profile.githubHandle}
                </a>
              </li>
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-haze hover:text-ink">
                  <LinkedInIcon /> LinkedIn profile
                </a>
              </li>
              <li>
                <a href={profile.resume} download className="inline-flex items-center gap-3 text-haze hover:text-ink">
                  <DownloadIcon /> Resume (PDF)
                </a>
              </li>
            </ul>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
