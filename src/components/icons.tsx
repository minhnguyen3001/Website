// Inline icons: brand marks (GitHub, LinkedIn) are no longer in lucide, and the site needs only a handful.
type P = { className?: string };
const base = { width: 18, height: 18, "aria-hidden": true, focusable: false } as const;

export const GitHubIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

export const LinkedInIcon = ({ className }: P) => (
  <svg {...base} viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

// "MN" monogram: two monoline letters on an accent baseline. Same drawing as src/app/icon.svg.
export const Monogram = ({ className }: P) => (
  <svg viewBox="0 0 32 32" width="32" height="32" aria-hidden focusable={false} className={className}>
    <rect width="32" height="32" rx="8" fill="#0e1628" />
    <rect x=".5" y=".5" width="31" height="31" rx="7.5" fill="none" stroke="#2a3b5c" />
    <path d="M5 22.5V9.5l5 7 5-7v13M18.5 22.5V9.5l8 13V9.5" fill="none" stroke="#e7ebf3" strokeWidth={2.2} strokeLinecap="square" />
    <path d="M5 26h21.5" stroke="#f2b25c" strokeWidth={1.6} strokeLinecap="round" />
  </svg>
);

const Stroke =({ d, className }: P & { d: string }) => (
  <svg {...base} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d={d} />
  </svg>
);

export const MailIcon = (p: P) => <Stroke {...p} d="M3 6.5h18v11H3zM3.5 7l8.5 6.5L20.5 7" />;
export const DownloadIcon = (p: P) => <Stroke {...p} d="M12 3.5v12M7 10.5l5 5 5-5M4.5 20.5h15" />;
export const ExternalIcon = (p: P) => <Stroke {...p} d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6" />;
export const MenuIcon = (p: P) => <Stroke {...p} d="M4 7h16M4 12h16M4 17h16" />;
export const CloseIcon = (p: P) => <Stroke {...p} d="M6 6l12 12M18 6 6 18" />;
export const FileIcon = (p: P) => <Stroke {...p} d="M6 2.5h8.5l4 4v15H6zM14.5 2.5v4h4M9 12.5h6M9 16h6" />;
export const ArrowLeftIcon = (p: P) => <Stroke {...p} d="M19 12H5M11 6l-6 6 6 6" />;
export const ArrowRightIcon = (p: P) => <Stroke {...p} d="M5 12h14M13 6l6 6-6 6" />;

// Small red "PDF" document mark for document buttons.
export const PdfIcon = ({ className }: P) => (
  <svg viewBox="0 0 20 24" width="16" height="19" aria-hidden focusable={false} className={className}>
    <path d="M3 0h10l7 7v15a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V2a2 2 0 0 1 2-2z" fill="#E5484D" />
    <path d="M13 0v5a2 2 0 0 0 2 2h5z" fill="#F7A3A5" />
    <text x="10.5" y="18.2" textAnchor="middle" fontSize="6.4" fontWeight="700" fill="#fff" fontFamily="Arial, Helvetica, sans-serif">PDF</text>
  </svg>
);

export const SunIcon = (p: P) => (
  <Stroke {...p} d="M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
);
export const MoonIcon = (p: P) => <Stroke {...p} d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />;
