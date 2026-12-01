import Link from "next/link";
import { ContactForm } from "@/components/ContactForm";
import { ContourField } from "@/components/ContourField";
import { DownloadIcon, GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { ProjectFeature, ProjectRow } from "@/components/ProjectRow";
import { Section, Tags } from "@/components/Section";
import { TechMap } from "@/components/TechMap";
import { about, education, experience, profile, research, skills } from "@/data/profile";
import { featured, projects } from "@/data/projects";

export default function Home() {
  const [flagship, ...rest] = featured;

  return (
    <>
      {/* Hero */}
      <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden pt-28 md:pt-32">
        <ContourField className="absolute inset-0 -z-10 size-full [mask-image:linear-gradient(to_right,transparent_0%,black_45%)] max-md:[mask-image:linear-gradient(to_bottom,black_0%,transparent_75%)] max-md:opacity-70" />
        <div className="mx-auto w-full max-w-[90rem] px-5 pb-16 sm:px-8 md:pb-24 lg:px-12">
          <p className="text-haze">
            {profile.fullName}, computer science at DePaul University
          </p>
          <h1 className="mt-5 max-w-[11ch] text-display font-semibold text-ink">{profile.headline}</h1>
          <p className="mt-8 max-w-[40rem] text-[1.0625rem] text-ink/85 sm:text-lg md:text-xl md:leading-relaxed">{profile.subhead}</p>
          <p className="mt-4 max-w-[40rem] text-haze">
            Interested in {profile.interests.slice(0, -1).join(", ")} and {profile.interests.at(-1)}.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link href="#work" className="rounded-full bg-sodium px-6 py-3 font-medium text-night transition-opacity hover:opacity-90">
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

      <Section id="about" title="About">
        <div className="max-w-[42rem] space-y-6 text-lg leading-relaxed text-ink/90">
          {about.map((p) => (
            <p key={p.slice(0, 24)}>{p}</p>
          ))}
        </div>
      </Section>

      <Section id="work" title="Selected work" intro="Five projects, chosen for depth over count. Each links to a case study and its source.">
        <ProjectFeature p={flagship} />
        <div className="mt-20">
          {rest.map((p) => (
            <ProjectRow key={p.slug} p={p} />
          ))}
        </div>
        <Link href="/projects" className="link mt-4 inline-block text-ink">
          See all {projects.length} projects, filterable by area
        </Link>
      </Section>

      <Section id="research" title="Research" intro="Undergraduate research at DePaul, in health data and in visualization infrastructure.">
        <div className="space-y-16">
          {research.map((r) => (
            <article key={r.title} className="max-w-3xl">
              <p className="text-sm text-haze">{r.dates}</p>
              <h3 className="mt-2 text-2xl font-semibold leading-snug tracking-[-0.015em] text-ink">{r.title}</h3>
              <p className="mt-1 text-haze">
                {r.program}, {r.institution}
              </p>
              <p className="mt-6 border-l-2 border-sodium pl-5 text-lg italic text-ink/90">{r.question}</p>
              <ul className="mt-6 space-y-2 text-ink/85">
                {r.methods.map((m) => (
                  <li key={m} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-haze">
                    {m}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-ink/85">{r.outcome}</p>
              {r.collaborators && <p className="mt-3 text-sm text-haze">{r.collaborators}</p>}
              {r.slug && (
                <Link href={`/projects/${r.slug}`} className="link mt-5 inline-block text-ink">
                  Read the case study
                </Link>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" title="Experience">
        <ol className="relative border-l border-rule">
          {experience.map((r) => (
            <li key={r.title + r.start} className="relative pb-14 pl-8 last:pb-0">
              <span aria-hidden className="absolute -left-[5px] top-2 size-[9px] rounded-full border border-sodium bg-night" />
              <p className="text-sm text-haze">
                {r.start} to {r.end}
              </p>
              <h3 className="mt-1 text-xl font-semibold tracking-[-0.01em] text-ink">{r.title}</h3>
              <p className="text-haze">
                {r.org}, {r.place}
              </p>
              <ul className="mt-4 max-w-3xl space-y-2 text-ink/85">
                {r.points.map((pt) => (
                  <li key={pt} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-haze">
                    {pt}
                  </li>
                ))}
              </ul>
              <Tags items={r.tools} className="mt-4" />
            </li>
          ))}
        </ol>
      </Section>

      <Section id="map" title="Technical map" intro="How my projects, the areas they belong to and the tools behind them connect.">
        <TechMap />
      </Section>

      <Section id="skills" title="Skills" intro="Only what my coursework, research and projects show. No ratings.">
        <dl className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {skills.map((s) => (
            <div key={s.group}>
              <dt className="mb-3 font-medium text-ink">{s.group}</dt>
              <dd>
                <Tags items={s.items} />
              </dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section id="education" title="Education">
        <div className="max-w-3xl">
          <h3 className="text-2xl font-semibold tracking-[-0.015em] text-ink">{education.school}</h3>
          <p className="mt-1 text-ink/90">
            {education.degree}, {education.minor.toLowerCase()}
          </p>
          <p className="text-haze">
            {education.graduation}. {education.honors.join(", ")}.
          </p>
          <h4 className="mt-10 font-medium text-ink">Relevant coursework</h4>
          <Tags items={education.coursework} className="mt-3" />
          <h4 className="mt-10 font-medium text-ink">Campus activities</h4>
          <ul className="mt-3 grid gap-4 sm:grid-cols-3">
            {education.activities.map((a) => (
              <li key={a.name} className="border-t border-rule pt-3">
                <p className="text-ink">{a.name}</p>
                <p className="text-sm text-haze">{a.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </Section>

      <Section id="contact" title="Contact" intro="Open to internships, research collaborations and graduate-school conversations.">
        <div className="grid gap-14 xl:grid-cols-[1fr_1.1fr]">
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
