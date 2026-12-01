"use client";

import { useState } from "react";
import { categories, projects, type Category } from "@/data/projects";
import { ProjectRow } from "./ProjectRow";

export function ProjectFilter() {
  const [cat, setCat] = useState<Category | "All">("All");
  const shown = cat === "All" ? projects : projects.filter((p) => p.categories.includes(cat));

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="mb-12 flex flex-wrap gap-2">
        {(["All", ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-1.5 text-[0.95rem] transition-colors ${
              cat === c ? "border-sodium bg-sodium text-night" : "border-rule text-haze hover:text-ink"
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">
        {shown.length} projects shown
      </p>
      {shown.map((p) => (
        <ProjectRow key={p.slug} p={p} />
      ))}
    </div>
  );
}
