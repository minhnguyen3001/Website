import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/ProjectDetails";
import { getProject, projects } from "@/data/projects";
import { ogBase } from "@/lib/og";
import { siteUrl } from "@/lib/site";

// Shareable page for each project; the same content opens in a window from the project cards.
// Only projects with a write-up exist; anything else is a 404.
export const dynamicParams = false;

const withDetails = projects.filter((p) => p.study);

export function generateStaticParams() {
  return withDetails.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.plain,
    alternates: { canonical: `${siteUrl}/projects/${p.slug}/` },
    openGraph: { ...ogBase, title: `${p.title}: ${p.tagline}`, description: p.plain, url: `${siteUrl}/projects/${p.slug}/`, images: p.media ? [`${new URL(siteUrl).origin}${p.media.src}`] : ogBase.images },
  };
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const p = getProject((await params).slug);
  if (!p?.study) notFound();
  const next = withDetails[(withDetails.indexOf(p) + 1) % withDetails.length];

  return (
    <article className="mx-auto max-w-[56rem] px-6 pb-20 pt-28 sm:px-10">
      <Link href="/projects" className="link text-sm text-haze">
        All projects
      </Link>
      <div className="mt-8">
        <ProjectDetails p={p} titleAs="h1" />
      </div>
      <nav aria-label="Next project" className="mt-12 border-t border-rule pt-8">
        <p className="text-sm text-haze">Next project</p>
        <Link href={`/projects/${next.slug}`} className="mt-1 inline-block text-2xl font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-sodium">
          {next.title}
        </Link>
      </nav>
    </article>
  );
}
