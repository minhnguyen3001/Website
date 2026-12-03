"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { CloseIcon, DownloadIcon, ExternalIcon } from "./icons";

const pill =
  "inline-flex items-center gap-1.5 rounded-full border border-rule px-3 py-1 text-sm text-ink transition-colors hover:border-sodium hover:text-sodium";

function ResumeDialog({ onClose }: { onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => ref.current?.showModal(), []);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current.close()}
      aria-label="Resume"
      className="m-auto flex h-[92dvh] w-[min(60rem,calc(100%-1.5rem))] flex-col overflow-hidden rounded-2xl border border-rule bg-night p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm [&:not([open])]:hidden"
    >
      <div className="flex flex-wrap items-center gap-3 border-b border-rule px-4 py-3 sm:px-6">
        <h2 className="mr-auto font-semibold">Resume</h2>
        <a href={profile.resume} target="_blank" rel="noopener" className={pill}>
          <ExternalIcon className="size-3.5" /> New tab
        </a>
        <a href={profile.resume} download className={pill}>
          <DownloadIcon className="size-3.5" /> Download
        </a>
        <button
          type="button"
          onClick={() => ref.current?.close()}
          aria-label="Close resume"
          autoFocus
          className="grid size-9 place-items-center rounded-full border border-rule text-haze transition-colors hover:border-sodium hover:text-ink"
        >
          <CloseIcon />
        </button>
      </div>
      {/* The browser's own PDF viewer: zoom, search and print work as usual. */}
      <iframe src={`${profile.resume}#view=FitH`} title={`Resume of ${profile.name}`} className="w-full flex-1 bg-white" />
    </dialog>
  );
}

// Opens the resume in a window on the page. Where the browser can't show a PDF inside a page
// (pdfViewerEnabled is false, e.g. Android Chrome) or the visitor asks for a new tab, the link
// opens the PDF in a new tab instead. Nothing is downloaded either way.
export function ResumeLink({ className, children }: { className?: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a
        href={profile.resume}
        target="_blank"
        rel="noopener"
        aria-haspopup="dialog"
        className={className}
        onClick={(e) => {
          if (!navigator.pdfViewerEnabled || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
          e.preventDefault();
          setOpen(true);
        }}
      >
        {children}
      </a>
      {open && <ResumeDialog onClose={() => setOpen(false)} />}
    </>
  );
}
