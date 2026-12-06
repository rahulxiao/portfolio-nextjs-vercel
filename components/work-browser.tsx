"use client";

import { useState } from "react";
import type { Project } from "@/lib/projects-data";
import { ProjectCard } from "./project-card";

// Category filter over the project grid.
export function WorkBrowser({ items }: { items: Project[] }) {
  const cats = ["All", ...Array.from(new Set(items.map((p) => p.category)))];
  const [cat, setCat] = useState("All");
  const shown = cat === "All" ? items : items.filter((p) => p.category === cat);

  return (
    <>
      <div className="mb-8 flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
        {cats.map((c) => {
          const n = c === "All" ? items.length : items.filter((p) => p.category === c).length;
          return (
            <button
              key={c}
              onClick={() => setCat(c)}
              aria-pressed={cat === c}
              className={`label cursor-pointer border px-3 py-1.5 transition-colors ${
                cat === c ? "border-ink bg-ink !text-paper" : "border-line hover:border-accent hover:text-accent"
              }`}
            >
              {c} {n}
            </button>
          );
        })}
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <ProjectCard key={p.id} p={p} priority={i < 3} />
        ))}
      </div>
    </>
  );
}
