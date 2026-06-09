import { ContactSection } from "@/components/contact-section";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Contact",
    description: "Get in touch with me for freelance opportunities, collaborations, or just to say hi.",
};

export default function ContactPage() {
    return (
        // <AnimatedBackground>
        <div className="pt-20">
            <ContactSection />
        </div>
        // </AnimatedBackground> 
    );
}
