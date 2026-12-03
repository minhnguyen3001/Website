"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { ArrowLeftIcon, ArrowRightIcon, CloseIcon, ExternalIcon } from "./icons";
import { Facts, ProjectDetails, ProjectIcon } from "./ProjectDetails";
import { Tags } from "./Section";

type Nav = { prev: Project; next: Project; go: (p: Project) => void };

// Native <dialog>: Esc closes it, focus is trapped and returned, the page behind is inert.
// With `nav`, Previous/Next buttons and the ← → keys move between projects without closing.
export function ProjectDialog({ p, onClose, nav }: { p: Project; onClose: () => void; nav?: Nav }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  useEffect(() => {
    ref.current?.scrollTo({ top: 0 });
  }, [p]);

  const navBtn =
    "inline-flex max-w-[48%] items-center gap-2 rounded-full border border-rule px-4 py-2 text-sm text-ink transition-colors hover:border-sodium hover:text-sodium";

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      onKeyDown={(e) => {
        if (!nav || e.target instanceof HTMLInputElement) return;
        if (e.key === "ArrowLeft") nav.go(nav.prev);
        if (e.key === "ArrowRight") nav.go(nav.next);
      }}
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
        {/* key: replays the entrance animation when moving to another project */}
        <div key={p.slug} className="animate-swap pr-10">
          <ProjectDetails p={p} />
        </div>
        <Link href={`/projects/${p.slug}`} className="link mt-8 inline-block text-sm text-haze">
          Open as a page (to share a link)
        </Link>
        {nav && (
          <nav aria-label="Other projects" className="mt-8 flex items-center justify-between gap-3 border-t border-rule pt-6">
            <button type="button" onClick={() => nav.go(nav.prev)} className={navBtn}>
              <ArrowLeftIcon className="size-4 shrink-0" />
              <span className="truncate">{nav.prev.title}</span>
            </button>
            <span className="hidden text-xs text-haze sm:block">← → to browse</span>
            <button type="button" onClick={() => nav.go(nav.next)} className={navBtn}>
              <span className="truncate">{nav.next.title}</span>
              <ArrowRightIcon className="size-4 shrink-0" />
            </button>
          </nav>
        )}
      </div>
    </dialog>
  );
}

// The whole card is clickable: the title button stretches over it, so card text stays readable to screen readers.
export function ProjectCard({ p, onOpen }: { p: Project; onOpen: () => void }) {
  const clickable = !!p.study;

  return (
    <article
      className={`spotlight group relative flex h-full flex-col rounded-xl border border-rule bg-deep/60 p-5 text-[0.95rem] leading-relaxed transition-[border-color,background-color,translate,box-shadow] duration-200 ${
        clickable ? "lift focus-within:border-sodium hover:border-sodium/60 hover:bg-deep" : ""
      }`}
    >
      <div className="flex items-center gap-3">
        <ProjectIcon p={p} />
        <h3 className="text-[1.05rem] font-semibold leading-snug text-ink">
          {clickable ? (
            <button
              type="button"
              onClick={onOpen}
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
        {p.demo && (
          // Sits above the card's stretched button, so it is its own click target.
          <a
            href={p.demo}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${p.title} live demo`}
            className="relative z-10 ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full border border-sodium/40 px-2.5 py-0.5 text-xs font-medium text-sodium transition-colors hover:bg-sodium hover:text-night"
          >
            <span aria-hidden className="live-dot size-1.5 rounded-full bg-sodium" />
            Live
            <ExternalIcon className="size-3" />
          </a>
        )}
      </div>
      <p className="mt-4 text-haze">{p.plain}</p>
      <div className="mt-5">
        <Facts p={p} />
      </div>
      <div className="mt-auto pt-5">
        <Tags items={p.tags} />
        {!clickable && <p className="mt-4 text-sm text-haze/80">From my resume. No public code or detail page yet.</p>}
      </div>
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
  const [open, setOpen] = useState<Project | null>(null);
  const browsable = items.filter((p) => p.study);
  const at = open ? browsable.indexOf(open) : -1;
  const nav: Nav | undefined =
    at >= 0 && browsable.length > 1
      ? { prev: browsable.at(at - 1)!, next: browsable[(at + 1) % browsable.length], go: setOpen }
      : undefined;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {items.map((p) => (
        <ProjectCard key={p.slug} p={p} onOpen={() => setOpen(p)} />
      ))}
      {open && <ProjectDialog p={open} onClose={() => setOpen(null)} nav={nav} />}
    </div>
  );
}
