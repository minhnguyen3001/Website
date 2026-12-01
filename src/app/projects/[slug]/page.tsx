import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ExternalIcon, GitHubIcon } from "@/components/icons";
import { Facts, ProjectIcon } from "@/components/ProjectCard";
import { Tags } from "@/components/Section";
import { getProject, projects } from "@/data/projects";

// Only projects with a detail page exist; anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.filter((p) => p.study).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title: `${p.title}: ${p.tagline}`, description: p.summary, images: p.thumbnail ? [p.thumbnail.src] : undefined },
  };
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="grid gap-3 border-t border-rule py-7 md:grid-cols-[12rem_1fr] md:gap-10">
      <h2 className="text-lg font-semibold text-ink">{title}</h2>
      <div className="max-w-[44rem] text-[0.95rem] leading-relaxed text-ink/85">{children}</div>
    </section>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-2">
    {items.map((x) => (
      <li key={x} className="relative pl-5 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2.5 before:bg-haze">
        {x}
      </li>
    ))}
  </ul>
);

export default async function CaseStudy({ params }: PageProps<"/projects/[slug]">) {
  const p = getProject((await params).slug);
  if (!p?.study) notFound();
  const s = p.study;
  const idx = projects.filter((x) => x.study).findIndex((x) => x.slug === p.slug);
  const withStudy = projects.filter((x) => x.study);
  const next = withStudy[(idx + 1) % withStudy.length];

  return (
    <article className="mx-auto max-w-[68rem] px-6 pb-24 pt-32 sm:px-10 lg:px-16">
      <Link href="/projects" className="link text-sm text-haze">
        All projects
      </Link>
      <header className="mt-8 max-w-4xl">
        <p className="text-haze">
          {p.year}. {p.status}.
        </p>
        <div className="mt-6"><ProjectIcon icon={p.icon} /></div>
        <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-ink md:text-5xl">{p.title}</h1>
        <p className="mt-3 text-lg text-ink/85 md:text-xl">{p.tagline}</p>
        <p className="mt-3 max-w-3xl text-haze">{p.plain}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          {p.demo && (
            <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-sodium px-6 py-3 font-medium text-night hover:opacity-90">
              Open live demo <ExternalIcon className="size-4" />
            </a>
          )}
          {p.repo && (
            <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-rule px-6 py-3 text-ink hover:border-sodium">
              <GitHubIcon className="size-4" /> Source on GitHub
            </a>
          )}
        </div>
      </header>

      {p.thumbnail && (
        <figure className="mt-10">
          <Image src={p.thumbnail.src} alt={p.thumbnail.alt} width={1600} height={1000} sizes="(min-width: 1440px) 1340px, 100vw" className="w-full rounded-xl border border-rule" priority />
          <figcaption className="mt-3 text-sm text-haze">{p.thumbnail.alt}. Captured from the live demo.</figcaption>
        </figure>
      )}

      <div className="mt-10">
        <Block title="At a glance">
          <Facts p={p} />
        </Block>
        <Block title="Technical summary">
          <p>{p.summary}</p>
        </Block>
        <Block title="The problem">
          <p>{s.problem}</p>
        </Block>
        <Block title="Approach">
          <List items={s.approach} />
        </Block>
        {s.architecture && (
          <Block title="Architecture">
            <ol className="flex flex-col items-start" aria-label="Data flow, top to bottom">
              {s.architecture.flow.map((step, i) => (
                <li key={step} className="flex flex-col items-start">
                  <span className="rounded-lg border border-rule bg-deep px-3.5 py-2 text-[0.95rem] text-ink">{step}</span>
                  {i < s.architecture!.flow.length - 1 && <span aria-hidden className="ml-5 h-5 w-px bg-sodium/70" />}
                </li>
              ))}
            </ol>
            <div className="mt-6">
              <List items={s.architecture.notes} />
            </div>
          </Block>
        )}
        <Block title="My contribution">
          <List items={s.contributions} />
        </Block>
        <Block title="Results">
          <List items={s.results} />
        </Block>
        {s.caveats && (
          <Block title="What this does not show">
            <List items={s.caveats} />
          </Block>
        )}
        <Block title="Technologies">
          <Tags items={p.tech} />
        </Block>
      </div>

      <nav aria-label="Next project" className="mt-10 border-t border-rule pt-10">
        <p className="text-sm text-haze">Next project</p>
        <Link href={`/projects/${next.slug}`} className="mt-2 inline-block text-3xl font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-sodium md:text-4xl">
          {next.title}
        </Link>
      </nav>
    </article>
  );
}
