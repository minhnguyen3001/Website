"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { ResumeLink } from "./ResumeLink";
import { ThemeToggle } from "./ThemeToggle";
import {
  CloseIcon,
  GitHubIcon,
  LinkedInIcon,
  MenuIcon,
  Monogram,
} from "./icons";

const NAV = [
  { id: "projects", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "skills", label: "Skills" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [spied, setActive] = useState("");
  const active =
    pathname === "/"
      ? spied
      : pathname.startsWith("/projects")
        ? "projects"
        : "";

  // Scroll spy on the home page only.
  useEffect(() => {
    if (pathname !== "/") return;
    const els = NAV.map((n) => document.getElementById(n.id)).filter(
      Boolean,
    ) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const navLink = (n: (typeof NAV)[number], mobile = false) => (
    <Link
      key={n.id}
      href={`/#${n.id}`}
      onClick={() => setOpen(false)}
      aria-current={active === n.id ? "location" : undefined}
      className={
        mobile
          ? "block py-3 text-2xl text-ink"
          : `relative py-1 text-[0.95rem] transition-colors hover:text-ink ${active === n.id ? "text-ink" : "text-haze"}`
      }
    >
      {n.label}
      {!mobile && (
        <span
          aria-hidden
          className={`absolute -bottom-0.5 left-0 h-px bg-sodium transition-all duration-300 ${active === n.id ? "w-full" : "w-0"}`}
        />
      )}
    </Link>
  );

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-rule/60 bg-night/80 backdrop-blur-md">
      <div aria-hidden className="scroll-progress pointer-events-none absolute inset-x-0 -bottom-px h-0.5 bg-gradient-to-r from-sodium to-glow" />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:bg-deep focus:px-3 focus:py-2"
      >
        Skip to content
      </a>
      <div className="mx-auto flex h-16 max-w-[68rem] items-center justify-between px-6 sm:px-10 lg:px-16">
        <Link
          href="/"
          className="flex items-center gap-3 whitespace-nowrap font-semibold tracking-tight text-ink"
          onClick={() => setOpen(false)}
        >
          <Monogram className="size-8" />
          {profile.name}
        </Link>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 whitespace-nowrap lg:flex"
        >
          {NAV.map((n) => navLink(n))}
        </nav>

        <div className="flex items-center gap-4">
          <div className="hidden items-center gap-4 lg:flex">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="text-haze transition-colors hover:text-ink"
            >
              <GitHubIcon />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="text-haze transition-colors hover:text-ink"
            >
              <LinkedInIcon />
            </a>
            <ResumeLink className="rounded-full border border-rule px-4 py-1.5 text-[0.9rem] text-ink transition-colors hover:border-sodium hover:text-sodium">
              Resume
            </ResumeLink>
          </div>
          <ThemeToggle />

          <button
            type="button"
            className="-mr-2 p-2 text-ink lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="h-[calc(100dvh-4rem)] overflow-y-auto border-t border-rule bg-night px-5 pb-10 pt-4 lg:hidden"
        >
          <nav aria-label="Primary mobile">
            {NAV.map((n) => navLink(n, true))}
          </nav>
          <div className="mt-8 flex flex-col gap-4 border-t border-rule pt-8 text-haze">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <GitHubIcon /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <LinkedInIcon /> LinkedIn
            </a>
            <ResumeLink className="text-sodium">View resume (PDF)</ResumeLink>
          </div>
        </div>
      )}
    </header>
  );
}
