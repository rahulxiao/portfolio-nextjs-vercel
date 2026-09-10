"use client";

import React, { useState, useEffect } from "react";
import { 
    XIcon, 
    DownloadIcon, 
    ExternalLinkIcon, 
    FileTextIcon, 
    EyeIcon,
    LayersIcon
} from "lucide-react";
import { Button } from "@/components/ui/button";

const RESUME_DRIVE_URL = "https://drive.google.com/file/d/1VIxrf3WFbs2MwOmQLaYPH8cLeMOxiTtZ/view?usp=sharing";
const RESUME_PREVIEW_URL = "https://drive.google.com/file/d/1VIxrf3WFbs2MwOmQLaYPH8cLeMOxiTtZ/preview";
const LOCAL_RESUME_URL = "/resume.pdf";

export function ResumeModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [viewMode, setViewMode] = useState<"pdf" | "interactive">("pdf");

    useEffect(() => {
        const handleOpen = () => setIsOpen(true);
        window.addEventListener("open-resume-modal", handleOpen);
        return () => window.removeEventListener("open-resume-modal", handleOpen);
    }, []);

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 z-[110] flex items-center justify-center p-2 sm:p-6 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
            onClick={() => setIsOpen(false)}
        >
            <div 
                className="relative w-full max-w-4xl h-[92vh] bg-white dark:bg-zinc-950 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 my-auto"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/90 dark:bg-zinc-900/90 backdrop-blur-md shrink-0">
                    <div className="flex items-center gap-2.5">
                        <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                            <FileTextIcon className="w-4 h-4" />
                        </div>
                        <div>
                            <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100 block">
                                Rahul Biswas — Resume
                            </span>
                            <span className="text-[11px] text-zinc-500">
                                Full Stack Developer & Game Developer
                            </span>
                        </div>
                    </div>

                    {/* Action buttons */}
                    <div className="flex items-center gap-2">
                        {/* Direct PDF Download */}
                        <Button 
                            asChild
                            size="sm" 
                            className="gap-1.5 text-xs rounded-xl bg-purple-600 hover:bg-purple-500 text-white shadow-sm"
                        >
                            <a href={LOCAL_RESUME_URL} download="Rahul_Biswas_Resume.pdf">
                                <DownloadIcon className="w-3.5 h-3.5" />
                                Download PDF
                            </a>
                        </Button>

                        {/* Google Drive Link */}
                        <Button 
                            asChild
                            size="sm" 
                            variant="outline" 
                            className="gap-1.5 text-xs rounded-xl border-zinc-300 dark:border-zinc-700"
                        >
                            <a href={RESUME_DRIVE_URL} target="_blank" rel="noopener noreferrer">
                                <ExternalLinkIcon className="w-3.5 h-3.5" />
                                Google Drive
                            </a>
                        </Button>

                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close modal"
                            className="p-2 rounded-xl text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors ml-1"
                        >
                            <XIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* PDF Viewer Frame */}
                <div className="flex-1 w-full bg-zinc-100 dark:bg-zinc-900 relative overflow-hidden">
                    <iframe
                        src={RESUME_PREVIEW_URL}
                        title="Rahul Biswas Resume"
                        className="w-full h-full border-0"
                        allow="autoplay"
                    />

                    {/* Fallback bar if iframe takes time to load */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-zinc-950/80 backdrop-blur-md border border-white/10 text-white text-xs flex items-center gap-2 shadow-lg pointer-events-none">
                        <span>Previewing Google Drive PDF</span>
                        <span>•</span>
                        <a 
                            href={RESUME_DRIVE_URL} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="pointer-events-auto underline text-purple-400 hover:text-purple-300"
                        >
                            Open in new tab
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
