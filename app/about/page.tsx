import type { Metadata } from "next";
import Image from "next/image";
import { PHOTO, honors } from "@/lib/profile";
import { FaqBlock, InterestsBlock, PageHead, StoryBlock, ValuesBlock } from "@/components/sections";

export const metadata: Metadata = {
  title: "About",
  description: "Who Rahul Biswas is: a full-stack and game developer, his interests, what he values and answers to common questions.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="wrap pt-8 sm:pt-14">
      <PageHead title="About" note="A full-stack and game developer from Bangladesh. This page is who I am; the other pages go deeper." />
      <div className="grid gap-12 border-t border-line pt-10 lg:grid-cols-[1fr_16rem]">
        <div className="space-y-20">
          <StoryBlock title="Story" />
          <InterestsBlock />
          <ValuesBlock />
          <FaqBlock />
        </div>
        <aside className="space-y-4 lg:sticky lg:top-8 lg:self-start">
          <Image src={PHOTO} alt="Rahul Biswas" width={1000} height={1000} sizes="256px" className="h-auto w-full max-w-64 border border-line" />
          <ul className="space-y-1 text-sm">
            {honors.map((h) => (
              <li key={h} className="flex gap-2"><span className="text-accent">★</span>{h}</li>
            ))}
          </ul>
        </aside>
      </div>
    </div>
  );
}
