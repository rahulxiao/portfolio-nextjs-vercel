import type { Metadata } from "next";
import { PageHead, SkillsBlock } from "@/components/sections";

export const metadata: Metadata = {
  title: "Skills",
  description: "Languages, frameworks, engines and tools Rahul Biswas works with.",
  alternates: { canonical: "/skills" },
};

export default function SkillsPage() {
  return (
    <div className="wrap pt-8 sm:pt-14">
      <PageHead title="Skills" note="The languages, frameworks, engines and tools I use day to day." />
      <div className="border-t border-line pt-10">
        <SkillsBlock />
      </div>
    </div>
  );
}
