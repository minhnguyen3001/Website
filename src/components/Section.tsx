import type { ReactNode } from "react";

// Title and one-line intro on top, content full width below.
export function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="mx-auto max-w-[90rem] px-5 py-20 sm:px-8 md:py-24 lg:px-12">
      <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl">
        {title}
      </h2>
      {intro && <p className="mt-3 max-w-2xl text-haze">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  );
}

export function Tags({ items, className = "" }: { items: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <li key={t} className="rounded-full border border-rule px-3 py-0.5 text-sm text-haze">
          {t}
        </li>
      ))}
    </ul>
  );
}
