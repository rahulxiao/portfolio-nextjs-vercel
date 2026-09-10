import { Metadata } from "next";
import Link from "next/link";
import { 
    DownloadIcon, 
    ExternalLinkIcon, 
    FileTextIcon, 
    ArrowLeftIcon,
    SparklesIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
    title: "Resume | Rahul Biswas",
    description: "Full Stack Engineer & Game Developer Resume - Rahul Biswas. View or download CV.",
};

const RESUME_DRIVE_URL = "https://drive.google.com/file/d/1VIxrf3WFbs2MwOmQLaYPH8cLeMOxiTtZ/view?usp=sharing";
const RESUME_PREVIEW_URL = "https://drive.google.com/file/d/1VIxrf3WFbs2MwOmQLaYPH8cLeMOxiTtZ/preview";
const LOCAL_RESUME_URL = "/resume.pdf";

export default function ResumePage() {
    return (
        <main className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto flex flex-col gap-6">
            {/* Top Bar Navigation & Header */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white/70 dark:bg-zinc-900/70 backdrop-blur-md p-5 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                <div className="flex items-center gap-4">
                    <Button asChild variant="ghost" size="sm" className="rounded-xl gap-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white">
                        <Link href="/">
                            <ArrowLeftIcon className="w-4 h-4" />
                            Back to Home
                        </Link>
                    </Button>
                    <div className="h-6 w-px bg-zinc-200 dark:bg-zinc-800 hidden sm:block" />
                    <div>
                        <h1 className="text-xl font-black text-zinc-900 dark:text-white flex items-center gap-2">
                            <FileTextIcon className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                            Rahul Biswas — Curriculum Vitae
                        </h1>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Full-Stack Engineer & Game Developer • Updated 2025/2026
                        </p>
                    </div>
                </div>

                {/* Direct Action Buttons */}
                <div className="flex items-center gap-2.5 w-full sm:w-auto">
                    <Button
                        asChild
                        size="sm"
                        className="flex-1 sm:flex-initial gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-md"
                    >
                        <a href={LOCAL_RESUME_URL} download="Rahul_Biswas_Resume.pdf">
                            <DownloadIcon className="w-4 h-4" />
                            Download PDF
                        </a>
                    </Button>

                    <Button
                        asChild
                        size="sm"
                        variant="outline"
                        className="flex-1 sm:flex-initial gap-2 rounded-xl border-zinc-300 dark:border-zinc-700"
                    >
                        <a href={RESUME_DRIVE_URL} target="_blank" rel="noopener noreferrer">
                            <ExternalLinkIcon className="w-4 h-4" />
                            Google Drive
                        </a>
                    </Button>
                </div>
            </div>

            {/* Embedded Resume Viewport */}
            <div className="w-full h-[82vh] bg-zinc-100 dark:bg-zinc-900/60 rounded-3xl border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-xl relative">
                <iframe
                    src={RESUME_PREVIEW_URL}
                    title="Rahul Biswas Resume"
                    className="w-full h-full border-0"
                    allow="autoplay"
                />

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-zinc-950/80 backdrop-blur-md border border-white/10 text-white text-xs flex items-center gap-3 shadow-lg pointer-events-none">
                    <span className="flex items-center gap-1.5 font-medium">
                        <SparklesIcon className="w-3.5 h-3.5 text-purple-400" />
                        Previewing official resume
                    </span>
                    <span>•</span>
                    <a 
                        href={LOCAL_RESUME_URL} 
                        download="Rahul_Biswas_Resume.pdf" 
                        className="pointer-events-auto underline text-purple-400 hover:text-purple-300 font-semibold"
                    >
                        Direct PDF Download
                    </a>
                </div>
            </div>
        </main>
    );
}
