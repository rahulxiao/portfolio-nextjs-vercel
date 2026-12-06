import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PHOTO } from "@/lib/profile";
import { DossierNav } from "@/components/dossier-nav";
import { LocalTime } from "@/components/local-time";
import { EMAIL, GITHUB, LINKEDIN } from "@/components/site-footer";
import {
  ContactBlock, EducationBlock, ExperienceBlock, ProcessBlock, ServicesBlock, SkillsBlock, StoryBlock, WorkBlock,
} from "@/components/sections";

export const metadata: Metadata = {
  title: "Hire Rahul Biswas",
  description:
    "Hire Rahul Biswas, a full-stack and game developer. One-page brief with experience, projects, skills, services and contact details. Open to freelance, contract and full-time work.",
  alternates: { canonical: "/hire" },
};

const menu = [
  ["about", "About"],
  ["experience", "Experience"],
  ["work", "Work"],
  ["skills", "Skills"],
  ["services", "Services"],
  ["education", "Education"],
  ["process", "Process"],
  ["contact", "Contact"],
];

export default function HirePage() {
  return (
    <div className="wrap grid gap-12 pt-8 lg:grid-cols-[17rem_1fr] lg:gap-16">
      <aside className="lg:sticky lg:top-8 lg:h-fit">
        <div className="flex gap-5 lg:block">
          <Image src={PHOTO} alt="Rahul Biswas" width={1000} height={1000} priority sizes="136px" className="h-auto w-28 border border-line lg:w-36" />
          <div className="lg:mt-5">
            <h1 className="font-display text-4xl leading-none">Rahul <span className="italic">Biswas</span></h1>
            <p className="mt-2">Full-stack &amp; game developer</p>
            <p className="label mt-3 flex flex-wrap items-center gap-x-2">
              <span className="inline-block h-2 w-2 rounded-full bg-accent" /> Available <span aria-hidden>·</span> <LocalTime />
            </p>
          </div>
        </div>

        <div className="mt-6 space-y-1 text-sm">
          <a href={`mailto:${EMAIL}`} className="link block break-all">{EMAIL}</a>
          <a href="/resume.pdf" className="link block">Resume (PDF) ↓</a>
          <span className="block">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
            {" · "}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
          </span>
        </div>

        <nav aria-label="Sections" className="mt-8 border-t border-line pt-5">
          <DossierNav items={menu} />
        </nav>
        <Link href="/" className="label mt-8 hidden hover:text-accent lg:block">← Back to index</Link>
      </aside>

      <div className="min-w-0 space-y-24">
        <StoryBlock title="About" />
        <ExperienceBlock />
        <WorkBlock />
        <SkillsBlock />
        <ServicesBlock />
        <EducationBlock />
        <ProcessBlock />
        <ContactBlock />
      </div>
    </div>
  );
}
