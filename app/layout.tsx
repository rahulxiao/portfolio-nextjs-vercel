import type { Metadata } from "next";
import { Geist, Geist_Mono, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { ChatBot } from "@/components/chatbot";

const sans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const mono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });
const display = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const title = "Rahul Biswas | Full Stack & Game Developer";
const description =
  "Rahul Biswas is a full-stack and game developer. He builds web apps, mobile apps and games with Next.js, NestJS, Laravel and Unreal Engine, and is open to freelance and full-time work.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rahulxiao.cloud"),
  title: { default: title, template: "%s | Rahul Biswas" },
  description,
  authors: [{ name: "Rahul Biswas" }],
  creator: "Rahul Biswas",
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  openGraph: { type: "website", siteName: "Rahul Biswas", locale: "en_US" },
  twitter: { card: "summary_large_image" },
};

// Runs before paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){}`;

const SITE = "https://www.rahulxiao.cloud";
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "Rahul Biswas",
      url: SITE,
      image: `${SITE}/image/raahul_biswas.webp`,
      jobTitle: "Full Stack & Game Developer",
      description: "Full-stack and game developer.",
      alumniOf: { "@type": "CollegeOrUniversity", name: "American International University-Bangladesh" },
      worksFor: { "@type": "Organization", name: "Deepchain Labs" },
      knowsAbout: ["Full-stack web development", "Next.js", "React", "NestJS", "Laravel", "Mobile app development", "Game development", "Unreal Engine"],
      award: ["1st Runner-Up, AIUB CS Fest 2024 (App Showcasing)", "Finalist, NWU CS Fest 2025"],
      sameAs: ["https://github.com/rahulxiao", "https://www.linkedin.com/in/rahul-biswas-6a2993232/"],
    },
    { "@type": "WebSite", "@id": `${SITE}/#website`, url: SITE, name: "Rahul Biswas", publisher: { "@id": `${SITE}/#person` }, inLanguage: "en" },
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#service`,
      name: "Rahul Biswas, web, mobile and game development",
      url: `${SITE}/services`,
      image: `${SITE}/image/raahul_biswas.webp`,
      founder: { "@id": `${SITE}/#person` },
            serviceType: ["Web development", "Full-stack development", "Mobile app development", "Game development"],
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${display.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <ChatBot />
      </body>
    </html>
  );
}
