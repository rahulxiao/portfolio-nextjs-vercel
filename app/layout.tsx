import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/header";
import { AnimatedBackground, Footer } from "@/components/ui";
import { ChatBot } from "@/components/chatbot";
import { CommandPalette } from "@/components/command-palette";
import { ResumeModal } from "@/components/resume-modal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.rahulxiao.cloud"),
  title: {
    default: "Rahul Biswas | Full Stack Developer",
    template: "%s | Rahul Biswas",
  },
  description: "Portfolio of Rahul Biswas, a full stack developer.",
  keywords: ["Rahul Biswas", "Full Stack Developer", "Portfolio", "Web Development", "React", "Next.js"],
  authors: [{ name: "Rahul Biswas" }],
  creator: "Rahul Biswas",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://www.rahulxiao.cloud",
    title: "Rahul Biswas | Full Stack Developer",
    description: "Portfolio of Rahul Biswas, a full stack developer.",
    siteName: "Rahul Biswas Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rahul Biswas | Full Stack Developer",
    description: "Portfolio of Rahul Biswas, a full stack developer.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" style={{ colorScheme: 'dark' }} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <AnimatedBackground>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
          <ChatBot />
          <CommandPalette />
          <ResumeModal />
        </AnimatedBackground>
      </body>
    </html>
  );
}
