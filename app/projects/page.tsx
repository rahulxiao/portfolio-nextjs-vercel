import type { Metadata } from "next";
import { PageHead, WorkBlock } from "@/components/sections";

export const metadata: Metadata = {
  title: "Work",
  description: "Portfolio of Rahul Biswas, full-stack and game developer: web apps, mobile apps and games with screenshots, stack and links.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="wrap pt-8 sm:pt-14">
      <PageHead title="Work" note="Web platforms, mobile apps and games. Open any project for the full description, stack and links." />
      <WorkBlock title="All projects" />
    </div>
  );
}
