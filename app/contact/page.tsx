import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { EMAIL, GITHUB, LINKEDIN } from "@/components/site-footer";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Rahul Biswas for freelance work, collaborations or just to say hi.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="wrap pt-10 sm:pt-16">
      <h1 className="font-display text-[clamp(3.5rem,12vw,10rem)] leading-[0.9]">
        Let&apos;s <span className="italic">talk</span>
      </h1>
      <div className="mt-14 grid gap-12 border-t border-line pt-8 md:grid-cols-[14rem_1fr]">
        <div className="space-y-5">
          <div>
            <p className="label">Email</p>
            <a href={`mailto:${EMAIL}`} className="link break-all">{EMAIL}</a>
          </div>
          <div>
            <p className="label">Elsewhere</p>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
            {" · "}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
          </div>
        </div>
        <ContactForm />
      </div>
    </div>
  );
}
