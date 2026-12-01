import type { Metadata } from "next";
import { ProjectFilter } from "@/components/ProjectFilter";
import { Section } from "@/components/Section";
import { TechMap } from "@/components/TechMap";
import { profile } from "@/data/profile";
import { ogBase } from "@/lib/og";
import { siteUrl } from "@/lib/site";

const description =
  "All projects by Hoang Minh Nguyen, computer science student at DePaul University: artificial intelligence, machine learning, data science, simulation, software engineering and research.";

export const metadata: Metadata = {
  title: "Projects",
  description,
  alternates: { canonical: `${siteUrl}/projects/` },
  openGraph: { ...ogBase, title: `Projects | ${profile.name}`, description, url: `${siteUrl}/projects/` },
};

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <Section id="all" titleAs="h1" title="All projects" intro="Click a project for the full details. Filter by area to narrow the list.">
        <ProjectFilter />
      </Section>
      <Section id="map" title="How they connect" intro="Select any area, project or technology to see what it links to.">
        <TechMap />
      </Section>
    </div>
  );
}
