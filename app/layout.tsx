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
  "Rahul Biswas builds web apps, mobile apps and games with Next.js, NestJS, Laravel and Unreal Engine.";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rahulxiao.cloud"),
  title: { default: title, template: "%s | Rahul Biswas" },
  description,
  keywords: ["Rahul Biswas", "Full Stack Developer", "Game Developer", "Next.js", "Portfolio"],
  authors: [{ name: "Rahul Biswas" }],
  creator: "Rahul Biswas",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "https://www.rahulxiao.cloud", title, description, siteName: "Rahul Biswas" },
  twitter: { card: "summary_large_image", title, description },
};

// Runs before paint so the saved theme never flashes.
const themeScript = `try{var t=localStorage.getItem("theme")||(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${display.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <ChatBot />
      </body>
    </html>
  );
}
