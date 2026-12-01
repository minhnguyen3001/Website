import type { ReactNode } from "react";

// Title and one-line intro on top, content full width below.
export function Section({
  id,
  title,
  titleAs: Title = "h2",
  intro,
  children,
}: {
  id: string;
  title: string;
  titleAs?: "h1" | "h2";
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className="mx-auto max-w-[68rem] px-6 sm:px-10 lg:px-16"
    >
      <div className="border-t border-rule/50 py-14 md:py-16">
        <Title
          id={`${id}-title`}
          className="text-2xl font-semibold tracking-[-0.02em] text-ink md:text-3xl"
        >
          {title}
        </Title>
        {intro && (
          <p className="mt-2 max-w-2xl text-haze">
            {intro}
          </p>
        )}
        <div className="mt-7">{children}</div>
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
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {items.map((t) => (
        <li
          key={t}
          className="rounded-full border border-rule px-2.5 py-0.5 text-[0.8rem] text-haze"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}
