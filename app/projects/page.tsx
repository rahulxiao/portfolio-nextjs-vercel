import type { Metadata } from "next";
import { projects } from "@/lib/projects-data";
import { WorkList } from "@/components/work-list";

export const metadata: Metadata = {
  title: "Work",
  description: "Web apps, mobile apps and games built by Rahul Biswas.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <section className="wrap pt-10 sm:pt-16">
      <p className="label mb-4">{projects.length} projects</p>
      <h1 className="font-display mb-12 text-[clamp(3.5rem,12vw,10rem)] leading-[0.9]">Work</h1>
      <WorkList items={projects} />
    </section>
  );
}
