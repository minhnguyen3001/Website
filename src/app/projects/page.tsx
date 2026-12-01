import type { Metadata } from "next";
import { ProjectFilter } from "@/components/ProjectFilter";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description: "Every project by Minh Nguyen across AI and machine learning, intelligent systems, data science, software engineering and research.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[90rem] px-5 pb-28 pt-36 sm:px-8 lg:px-12">
      <h1 className="text-5xl font-semibold tracking-[-0.03em] text-ink md:text-7xl">Projects</h1>
      <p className="mt-6 max-w-2xl text-lg text-haze">
        Everything worth showing, from research to a city simulator. Projects marked &ldquo;No public repository&rdquo; are on my resume but
        not on GitHub. More experiments live on{" "}
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="link text-ink">
          my GitHub profile
        </a>
        .
      </p>
      <div className="mt-16">
        <ProjectFilter />
      </div>
    </div>
  );
}
