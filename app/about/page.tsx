import { AboutSection } from "@/components/about-section";
import { SkillsSection } from "@/components/skills-section";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "About Me",
    description: "Learn more about my background, education, and what drives me as a developer.",
};

export default function AboutPage() {
    return (
        // <AnimatedBackground>
        <div className="pt-20">
            <AboutSection />
            <SkillsSection />
        </div>
        // </AnimatedBackground>
    );
}
