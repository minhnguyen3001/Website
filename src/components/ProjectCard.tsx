import Link from "next/link";
import type { Project } from "@/data/projects";
import { Tags } from "./Section";

const GLYPHS: Record<Project["icon"], string> = {
  city: "M4 20V10h5v10M9 20V5h6v15M15 20v-8h5v8M3 20h18M11.5 8h1M11.5 11h1M11.5 14h1",
  health: "M3 12h4l2-5 4 10 2-5h6",
  chart3d: "M12 3 4 7.5v9L12 21l8-4.5v-9L12 3zM4 7.5 12 12l8-4.5M12 12v9",
  agent: "M8 8h8a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2zM12 4v4M10 13h.01M14 13h.01M3 13h3M18 13h3",
  stocks: "M4 19h16M5 15l4-4 3 3 6-7M14 7h4v4",
  bike: "M6 17.5a3.5 3.5 0 1 0 0-.01M18 17.5a3.5 3.5 0 1 0 0-.01M6 17.5l4-7h5l3 7M9 7h3M15 10.5 13.5 7",
  plant: "M12 21v-8M12 13c0-4 3-6 7-6 0 4-3 6-7 6zM12 15c0-3-2-5-6-5 0 3 2 5 6 5zM7 21h10",
};

export function ProjectIcon({ icon }: { icon: Project["icon"] }) {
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

// The whole card is clickable: the title link stretches over it (keeps card text readable to screen readers).
export function ProjectCard({ p }: { p: Project }) {
  return (
    <article
      className={`group relative flex h-full flex-col rounded-xl border border-rule bg-deep/60 p-5 text-[0.95rem] leading-relaxed transition-colors ${
        p.study ? "focus-within:border-sodium hover:border-sodium/60 hover:bg-deep" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <ProjectIcon icon={p.icon} />
        <h3 className="text-[1.05rem] font-semibold leading-snug text-ink">
          {p.study ? (
            <Link href={`/projects/${p.slug}`} className="outline-none after:absolute after:inset-0 after:rounded-xl">
              {p.title.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="whitespace-nowrap">
                {p.title.split(" ").at(-1)}
                <span aria-hidden className="ml-2 inline-block text-sodium transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          ) : (
            p.title
          )}
        </h3>
      </div>
      <p className="mt-4 text-haze">{p.plain}</p>
      <div className="mt-5">
        <Facts p={p} />
      </div>
      <div className="mt-auto pt-5">
        <Tags items={p.tags} />
        {!p.study && <p className="mt-4 text-sm text-haze/80">From my resume. No public code or detail page yet.</p>}
      </div>
    </article>
  );
}

export function ProjectGrid({ items }: { items: Project[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <ProjectCard key={p.slug} p={p} />
      ))}
    </div>
  );
}
