import type { Metadata } from "next";
import { ContactBlock, PageHead } from "@/components/sections";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Rahul Biswas for freelance work, collaborations or a full-time role.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="wrap pt-8 sm:pt-14">
      <PageHead title="Contact" note="Open to full-time, contract and freelance work. Email is fastest." />
      <div className="border-t border-line pt-10">
        <ContactBlock />
      </div>
    </div>
  );
}
