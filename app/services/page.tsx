import type { Metadata } from "next";
import { PageHead, ProcessBlock, ServicesBlock } from "@/components/sections";

export const metadata: Metadata = {
  title: "Services",
  description: "Web, full-stack, mobile and game development services from Rahul Biswas, and how a project runs.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="wrap pt-8 sm:pt-14">
      <PageHead title="Services" note="What I can build for you, and how a project runs from first call to launch." />
      <div className="space-y-20 border-t border-line pt-10">
        <ServicesBlock />
        <ProcessBlock />
      </div>
    </div>
  );
}
