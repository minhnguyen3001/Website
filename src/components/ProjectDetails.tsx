import Image from "next/image";
import type { Project } from "@/data/projects";
import { ExternalIcon, GitHubIcon, PdfIcon } from "./icons";
import { Tags } from "./Section";

// Full project write-up. Shared by the pop-up window on the home/projects pages and the
// standalone /projects/<slug> page, so both always show the same content.

const GLYPHS: Record<Project["icon"], string> = {
  city: "M4 20V10h5v10M9 20V5h6v15M15 20v-8h5v8M3 20h18M11.5 8h1M11.5 11h1M11.5 14h1",
  health: "M3 12h4l2-5 4 10 2-5h6",
  chart3d: "M12 3 4 7.5v9L12 21l8-4.5v-9L12 3zM4 7.5 12 12l8-4.5M12 12v9",
  agent: "M8 8h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM12 4v4M10 13h.01M14 13h.01M3 13h3M18 13h3",
  stocks: "M4 19h16M5 15l4-4 3 3 6-7M14 7h4v4",
  bike: "M6 17.5a3.5 3.5 0 1 0 0-.01M18 17.5a3.5 3.5 0 1 0 0-.01M6 17.5l4-7h5l3 7M9 7h3M15 10.5 13.5 7",
  plant: "M12 21v-8M12 13c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5zM7 21h10",
};

// The project's own logo when it has one, otherwise a line glyph.
export function ProjectIcon({ p }: { p: Project }) {
  if (p.logo)
    // eslint-disable-next-line @next/next/no-img-element -- tiny SVG, nothing to optimise
    return <img src={p.logo} alt="" width={40} height={40} className="size-10 shrink-0 rounded-lg" />;
  const icon = p.icon;
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-rule bg-night text-sodium">
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={GLYPHS[icon]} />
      </svg>
    </span>
  );
}

export function Facts({ p }: { p: Project }) {
  return (
    <div>
      {p.flow && (
        <ol className="mb-3 flex flex-wrap items-center gap-1.5 text-[0.8rem]" aria-label="Process">
          {p.flow.map((step, i) => (
            <li key={step} className="flex items-center gap-1.5">
              <span className="rounded-md border border-rule px-2 py-0.5 text-ink">{step}</span>
              {i < p.flow!.length - 1 && <span aria-hidden className="text-haze">→</span>}
            </li>
          ))}
        </ol>
      )}
      <h4 className="font-medium text-ink">{p.facts.title}</h4>
      {p.facts.list && (
        <ul className="mt-1.5 space-y-1 text-haze">
          {p.facts.list.map((x) => (
            <li key={x} className="relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:size-1 before:rounded-full before:bg-sodium/80">
              {x}
            </li>
          ))}
        </ul>
      )}
      {p.facts.table && (
        <table className="mt-1.5 w-full">
          <tbody>
            {p.facts.table.map(([k, v]) => (
              <tr key={k} className="border-b border-rule last:border-0">
                <th scope="row" className="py-1.5 pr-3 text-left font-normal text-haze">
                  {k}
                </th>
                <td className="whitespace-nowrap py-1.5 text-right text-ink">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const List = ({ items }: { items: string[] }) => (
  <ul className="space-y-1.5">
    {items.map((x) => (
      <li key={x} className="relative pl-4 before:absolute before:left-0 before:top-[0.65em] before:size-1 before:rounded-full before:bg-sodium/80">
        {x}
      </li>
    ))}
  </ul>
);

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="border-t border-rule pt-6">
      <h3 className="font-semibold text-ink">{title}</h3>
      <div className="mt-3 text-[0.95rem] leading-relaxed text-ink/85">{children}</div>
    </section>
  );
}

export function ProjectMedia({ p }: { p: Project }) {
  const m = p.media;
  if (!m) return null;
  return (
    <figure>
      {m.video ? (
        // Plays like a GIF: silent, looping, starts by itself (a GIF of this clip would be ~10x larger).
        <video
          src={m.video}
          poster={m.src}
          width={m.width}
          height={m.height}
          autoPlay
          muted
          loop
          playsInline
          aria-label={m.alt}
          className="w-full rounded-lg border border-rule"
        />
      ) : (
        <a href={m.href ?? m.src} target="_blank" rel="noopener noreferrer" title="Open full size">
          <Image src={m.src} alt={m.alt} width={m.width} height={m.height} sizes="(min-width: 1024px) 860px, 100vw" className="w-full rounded-lg border border-rule" />
        </a>
      )}
      <figcaption className="mt-2 text-sm text-haze">{m.caption}</figcaption>
    </figure>
  );
}

export function ProjectDetails({ p, titleAs: Title = "h2" }: { p: Project; titleAs?: "h1" | "h2" }) {
  const s = p.study;
  return (
    <div className="space-y-6">
      <header>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
          <ProjectIcon p={p} />
          <Title className="text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl">{p.title}</Title>
          <div className="flex flex-wrap gap-2">
            {p.repo && (
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3 py-1 text-sm text-ink hover:border-sodium">
                <GitHubIcon className="size-4" /> GitHub
              </a>
            )}
            {p.documents?.map((d) => (
              <a key={d.href} href={d.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-rule px-3 py-1 text-sm text-ink hover:border-sodium">
                <PdfIcon className="h-4 w-auto" /> {d.label}
              </a>
            ))}
            {p.demo && (
              <a href={p.demo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full bg-sodium px-3 py-1 text-sm font-medium text-night hover:opacity-90">
                Live demo <ExternalIcon className="size-3.5" />
              </a>
            )}
          </div>
        </div>
        <p className="mt-3 text-sm text-haze">
          {p.year}. {p.status}.
        </p>
        <Tags items={p.tech} className="mt-4" />
        <p className="mt-5 text-lg leading-relaxed text-ink/90">{p.plain}</p>
      </header>

      <ProjectMedia p={p} />

      <Block title="At a glance">
        <Facts p={p} />
      </Block>
      <Block title="Summary">
        <p>{p.summary}</p>
      </Block>
      {s && (
        <>
          <Block title="The problem">
            <p>{s.problem}</p>
          </Block>
          <Block title="Approach">
            <List items={s.approach} />
          </Block>
          {s.architecture && (
            <Block title="Architecture">
              <ol className="flex flex-wrap items-center gap-1.5 text-sm" aria-label="Data flow">
                {s.architecture.flow.map((step, i) => (
                  <li key={step} className="flex items-center gap-1.5">
                    <span className="rounded-md border border-rule bg-deep px-2.5 py-1 text-ink">{step}</span>
                    {i < s.architecture!.flow.length - 1 && (
                      <span aria-hidden className="text-sodium">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
              <div className="mt-4">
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
        </>
      )}
    </div>
  );
}
