import { ProjectsSection } from "@/components/projects-section";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Projects",
    description: "Explore my portfolio of projects, including web applications, tools, and open-source contributions.",
};

export default function ProjectsPage() {
    return (
        // <AnimatedBackground>
        <div className="pt-20">
            <ProjectsSection />
        </div>
        // </AnimatedBackground>
    );
}
