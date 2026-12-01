"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { CloseIcon } from "./icons";
import { Facts, ProjectDetails, ProjectIcon } from "./ProjectDetails";
import { Tags } from "./Section";

// Native <dialog>: Esc closes it, focus is trapped and returned, the page behind is inert.
export function ProjectDialog({ p, onClose }: { p: Project; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-label={p.title}
      className="m-auto max-h-[90dvh] w-[min(56rem,calc(100%-1.5rem))] overflow-y-auto overscroll-contain rounded-2xl border border-rule bg-night p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="relative p-6 sm:p-9">
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close project details"
          autoFocus
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-full border border-rule text-haze transition-colors hover:border-sodium hover:text-ink sm:right-6 sm:top-6"
        >
          <CloseIcon />
        </button>
        <div className="pr-10">
          <ProjectDetails p={p} />
        </div>
        <Link href={`/projects/${p.slug}`} className="link mt-8 inline-block text-sm text-haze">
          Open as a page (to share a link)
        </Link>
      </div>
    </dialog>
  );
}

// The whole card is clickable: the title button stretches over it, so card text stays readable to screen readers.
export function ProjectCard({ p }: { p: Project }) {
  const [open, setOpen] = useState(false);
  const clickable = !!p.study;

  return (
    <article
      className={`group relative flex h-full flex-col rounded-xl border border-rule bg-deep/60 p-5 text-[0.95rem] leading-relaxed transition-colors ${
        clickable ? "focus-within:border-sodium hover:border-sodium/60 hover:bg-deep" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <ProjectIcon icon={p.icon} />
        <h3 className="text-[1.05rem] font-semibold leading-snug text-ink">
          {clickable ? (
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-haspopup="dialog"
              className="text-left outline-none after:absolute after:inset-0 after:cursor-pointer after:rounded-xl"
            >
              {p.title.split(" ").slice(0, -1).join(" ")}{" "}
              <span className="whitespace-nowrap">
                {p.title.split(" ").at(-1)}
                <span aria-hidden className="ml-2 inline-block text-sodium transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </span>
            </button>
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
        {!clickable && <p className="mt-4 text-sm text-haze/80">From my resume. No public code or detail page yet.</p>}
      </div>
      {open && <ProjectDialog p={p} onClose={() => setOpen(false)} />}
    </article>
  );
}

// A text button that opens a project's window (used outside the cards, e.g. in Research).
export function OpenProjectButton({ p, children }: { p: Project; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className="link text-left text-ink">
        {children}
      </button>
      {open && <ProjectDialog p={p} onClose={() => setOpen(false)} />}
    </>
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
