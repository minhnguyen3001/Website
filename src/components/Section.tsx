import type { ReactNode } from "react";

// Editorial section: title sits in a sticky left column on wide screens, content on the right.
export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-rule">
      <div className="mx-auto grid max-w-[90rem] gap-10 px-5 py-20 sm:px-8 md:py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-16 lg:px-12">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-[-0.02em] text-ink md:text-[2.5rem] md:leading-tight">
            {title}
          </h2>
          {intro && <p className="mt-4 max-w-sm text-haze">{intro}</p>}
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}

export function Tags({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-x-2 gap-y-2 ${className}`}>
      {items.map((t) => (
        <li key={t} className="rounded-full border border-rule px-3 py-0.5 text-sm text-haze">
          {t}
        </li>
      ))}
    </ul>
  );
}
