import { SkillsSection } from "@/components/skills-section";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Skills",
    description: "My technical skills, tools, and technologies I specialize in.",
};

export default function SkillsPage() {
    return (
        // <AnimatedBackground>
        <div className="pt-20">
            <SkillsSection />
        </div>
        // </AnimatedBackground>
    );
}
