import { ExperiencesSection } from "@/components/experiences-section";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Experience",
    description: "My professional work experience and journey as a software developer.",
};

export default function ExperiencesPage() {
    return (
        // <AnimatedBackground>
        <div className="pt-20">
            <ExperiencesSection />
        </div>
        // </AnimatedBackground>
    );
}
