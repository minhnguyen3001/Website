import type { ReactNode } from "react";

// Title and one-line intro on top, content full width below.
export function Section({
  id,
  title,
  intro,
  children,
}: {
  id: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-[78rem] px-6 sm:px-10 lg:px-16"
    >
      <div className="border-t border-rule/50 py-24 md:py-32">
        <h2
          id={`${id}-title`}
          className="text-3xl font-semibold tracking-[-0.02em] text-ink md:text-4xl"
        >
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-haze">
            {intro}
          </p>
        )}
        <div className="mt-14">{children}</div>
      </div>
    </section>
  );
}

export function Tags({
  items,
  className = "",
}: {
  items: string[];
  className?: string;
}) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full border border-rule px-3 py-0.5 text-sm text-haze"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
