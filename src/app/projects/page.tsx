import type { Metadata } from "next";
import { ProjectFilter } from "@/components/ProjectFilter";
import { Section } from "@/components/Section";
import { TechMap } from "@/components/TechMap";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects",
  description: "Every project by Minh Nguyen across AI and machine learning, intelligent systems, data science, software engineering and research.",
  alternates: { canonical: `${siteUrl}/projects/` },
};

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <Section id="all" title="All projects" intro="Click a project for the full details. Filter by area to narrow the list.">
        <ProjectFilter />
      </Section>
      <Section id="map" title="How they connect" intro="Select any area, project or technology to see what it links to.">
        <TechMap />
      </Section>
    </div>
  );
}
