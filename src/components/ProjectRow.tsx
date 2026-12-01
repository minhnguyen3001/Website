import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/data/projects";
import { ExternalIcon, GitHubIcon } from "./icons";
import { Tags } from "./Section";

function Links({ p }: { p: Project }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.95rem]">
      {p.study && (
        <Link href={`/projects/${p.slug}`} className="link text-ink">
          Read the case study
        </Link>
      )}
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5 text-ink">
          Open live demo <ExternalIcon className="size-3.5" />
        </a>
      )}
      {p.repo && (
        <a href={p.repo} target="_blank" rel="noopener noreferrer" className="link inline-flex items-center gap-1.5 text-haze">
          <GitHubIcon className="size-4" /> Source on GitHub
        </a>
      )}
      {!p.repo && <span className="text-sm text-haze">No public repository</span>}
    </div>
  );
}

export function ProjectFeature({ p }: { p: Project }) {
  return (
    <article className="group">
      {p.thumbnail && (
        <Link href={`/projects/${p.slug}`} className="block overflow-hidden rounded-xl border border-rule" tabIndex={-1} aria-hidden>
          <Image
            src={p.thumbnail.src}
            alt=""
            width={1600}
            height={1000}
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="w-full transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            priority
          />
        </Link>
      )}
      <div className="mt-7 grid gap-6 md:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <h3 className="text-[1.75rem] font-semibold leading-tight tracking-[-0.02em] text-ink md:text-4xl">
            {p.title}: {p.tagline.charAt(0).toLowerCase() + p.tagline.slice(1)}
          </h3>
          <p className="mt-4 text-lg text-haze">{p.summary}</p>
        </div>
        <p className="text-sm text-haze md:text-right">
          {p.year}
          <br />
          {p.status}
        </p>
      </div>
      <Tags items={p.tech} className="mt-6" />
      <Links p={p} />
    </article>
  );
}

export function ProjectRow({ p }: { p: Project }) {
  return (
    <article className="grid gap-4 border-t border-rule py-10 first:border-t-0 first:pt-0 md:grid-cols-[7rem_1fr] md:gap-8">
      <p className="text-sm text-haze">{p.year}</p>
      <div className="max-w-3xl">
        <h3 className="text-2xl font-semibold tracking-[-0.015em] text-ink">
          {p.study ? (
            <Link href={`/projects/${p.slug}`} className="transition-colors hover:text-sodium">
              {p.title}
            </Link>
          ) : (
            p.title
          )}
        </h3>
        <p className="mt-1 text-ink/85">{p.tagline}</p>
        <p className="mt-3 text-haze">{p.summary}</p>
        <p className="mt-3 text-sm text-haze">{p.status}</p>
        <Tags items={p.tech} className="mt-5" />
        <Links p={p} />
      </div>
    </article>
  );
}
