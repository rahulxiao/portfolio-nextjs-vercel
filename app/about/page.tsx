import { AboutSection } from "@/components/about-section";
import { GithubActivity } from "@/components/github-activity";
import { DeveloperSetup } from "@/components/developer-setup";
import { ServicesSection } from "@/components/services-section";
import { SkillsSection } from "@/components/skills-section";
import { HowItWorks } from "@/components/how-it-works";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Me | Rahul Biswas",
    description: "Learn more about my background, technical environment, skills, services, and engineering philosophy.",
};

export default function AboutPage() {
    return (
        <div className="pt-16 sm:pt-20">
            <AboutSection />
            
            {/* Live GitHub Activity, Tech Radar & Developer Setup */}
            <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-12 space-y-8">
                <GithubActivity />
                <DeveloperSetup />
            </div>

            <ServicesSection />
            <SkillsSection />
            <HowItWorks />
        </div>
    );
}
