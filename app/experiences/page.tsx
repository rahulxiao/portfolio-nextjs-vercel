import type { Metadata } from "next";
import { EducationBlock, ExperienceBlock, PageHead } from "@/components/sections";

export const metadata: Metadata = {
  title: "Experience",
  description: "Work experience, education and honours of Rahul Biswas.",
  alternates: { canonical: "/experiences" },
};

export default function ExperiencesPage() {
  return (
    <div className="wrap pt-8 sm:pt-14">
      <PageHead title="Experience" note="Where I've worked, what I studied and what I've been recognised for." />
      <div className="space-y-20 border-t border-line pt-10">
        <ExperienceBlock />
        <EducationBlock />
      </div>
    </div>
  );
}
