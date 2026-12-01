import Image from "next/image";
import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { ProjectGrid } from "@/components/ProjectCard";
import { Section, Tags } from "@/components/Section";
import { education, experience, profile, research, skills } from "@/data/profile";
import { featured, projects } from "@/data/projects";

const bullet = "relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:size-1 before:rounded-full before:bg-haze";

export default function Home() {
  return (
    <>
      {/* Intro: photo, name, links */}
      <section className="mx-auto max-w-[78rem] px-6 pb-24 pt-36 sm:px-10 md:pb-32 md:pt-44 lg:px-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-center sm:gap-14">
          <Image
            src="/minh-nguyen.jpg"
            alt={`Portrait of ${profile.name}`}
            width={400}
            height={400}
            priority
            className="size-36 shrink-0 rounded-full object-cover ring-1 ring-rule ring-offset-4 ring-offset-night md:size-52"
          />
          <div>
            <h1 className="bg-gradient-to-r from-sodium to-[#f8dcae] bg-clip-text pb-2 text-5xl font-semibold tracking-[-0.03em] text-transparent md:text-7xl">
              {profile.name}
            </h1>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-haze">{profile.intro}</p>
            <ul className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 text-lg">
              <li>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-sodium transition-colors hover:text-ink">
                  <LinkedInIcon className="size-6" /> LinkedIn
                </a>
              </li>
              <li>
                <a href={profile.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 text-sodium transition-colors hover:text-ink">
                  <GitHubIcon className="size-6" /> GitHub
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2.5 text-sodium transition-colors hover:text-ink">
                  <MailIcon className="size-6" /> Email
                </a>
              </li>
              <li>
                <a href={profile.resume} download className="inline-flex items-center gap-2.5 text-sodium transition-colors hover:text-ink">
                  <DownloadIcon className="size-6" /> Resume
                </a>
              </li>
            </ul>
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
        <div className="grid gap-8 lg:grid-cols-2">
          {research.map((r) => (
            <article key={r.title} className="flex flex-col rounded-2xl border border-rule p-6 leading-relaxed sm:p-9">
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
            <li key={r.title + r.start} className="grid gap-2 py-9 md:grid-cols-[12rem_1fr] md:gap-10">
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

      <Section id="education" title="Education">
        <article className="rounded-2xl border border-rule p-6 leading-relaxed sm:p-9">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-xl font-semibold text-ink">{education.school}</h3>
            <p className="text-haze">{education.graduation}</p>
          </div>
          <p className="mt-1 text-ink/90">
            {education.degree}, {education.minor.toLowerCase()}
          </p>
          <p className="text-haze">
            {education.place}. {education.honors.join(", ")}.
          </p>
          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              <h4 className="font-medium text-ink">Relevant coursework</h4>
              <Tags items={education.coursework} className="mt-4" />
            </div>
            <div>
              <h4 className="font-medium text-ink">Activities</h4>
              <ul className="mt-4 space-y-3">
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

      <Section id="stack" title="Tech stack" intro="Languages and tools I have used in coursework, research and projects.">
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {skills.map((s) => (
            <div key={s.group} className="rounded-2xl border border-rule p-6 sm:p-8">
              <h3 className="font-medium text-ink">{s.group}</h3>
              <Tags items={s.items} className="mt-4" />
            </div>
          ))}
        </div>
      </Section>

      <Section id="contact" title="Contact" intro="Open to internships, research collaborations and graduate-school conversations.">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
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
