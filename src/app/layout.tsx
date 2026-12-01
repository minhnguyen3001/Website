import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import { themeScript } from "@/components/ThemeToggle";
import { GitHubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { profile } from "@/data/profile";
import { siteUrl } from "@/lib/site";
import "./globals.css";

const schibsted = Schibsted_Grotesk({ variable: "--font-schibsted", subsets: ["latin"], display: "swap" });

const description =
  "Minh Nguyen is a computer science and data science student at DePaul University building intelligent systems: simulation, machine learning research and secure software.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: profile.name, template: `%s | ${profile.name}` },
  description,
  authors: [{ name: profile.fullName, url: profile.github }],
  openGraph: { type: "website", siteName: profile.name, title: profile.name, description, url: `${siteUrl}/`, images: [`${siteUrl}/og-preview.png`] },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#070d1a", colorScheme: "dark light" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${schibsted.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-dvh flex-col bg-night">
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <footer className="border-t border-rule">
          <div className="mx-auto flex max-w-[68rem] flex-col gap-6 px-6 py-10 text-sm text-haze sm:flex-row sm:items-center sm:justify-between sm:px-10 lg:px-16">
            <p>
              {profile.fullName}, {profile.location}
            </p>
            <div className="flex items-center gap-6">
              <a href={`mailto:${profile.email}`} className="flex items-center gap-2 hover:text-ink">
                <MailIcon className="size-4" /> Email
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-ink">
                <GitHubIcon className="size-4" /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-ink">
                <LinkedInIcon className="size-4" /> LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
