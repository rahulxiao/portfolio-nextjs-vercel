"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useRouter } from "next/navigation";
import { 
    SearchIcon, 
    XIcon, 
    FolderGit2Icon, 
    HomeIcon, 
    UserIcon, 
    BriefcaseIcon, 
    MailIcon, 
    CopyIcon, 
    ExternalLinkIcon, 
    BotIcon, 
    FileTextIcon, 
    SunMoonIcon,
    CheckIcon,
    CommandIcon
} from "lucide-react";
import { projects } from "@/lib/projects-data";

interface PaletteItem {
    id: string;
    type: string;
    title: string;
    subtitle?: string;
    icon: React.ComponentType<{ className?: string }>;
    action: () => void;
}

export function CommandPalette() {
    const [isOpen, setIsOpen] = useState(false);
    const [query, setQuery] = useState("");
    const [copied, setCopied] = useState(false);
    const [selectedIndex, setSelectedIndex] = useState(0);
    const router = useRouter();

    const openPalette = useCallback(() => {
        setIsOpen(true);
        setQuery("");
        setSelectedIndex(0);
    }, []);

    const closePalette = useCallback(() => {
        setIsOpen(false);
    }, []);

    // Listen for Ctrl+K / Cmd+K and custom event
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setIsOpen((prev) => !prev);
            } else if (e.key === "Escape" && isOpen) {
                closePalette();
            }
        };

        const handleCustomOpen = () => openPalette();

        window.addEventListener("keydown", handleKeyDown);
        window.addEventListener("open-command-palette", handleCustomOpen);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            window.removeEventListener("open-command-palette", handleCustomOpen);
        };
    }, [isOpen, closePalette, openPalette]);

    // Items list
    const items = useMemo(() => {
        const navItems: PaletteItem[] = [
            { id: "nav-home", type: "Navigation", title: "Home", icon: HomeIcon, action: () => router.push("/") },
            { id: "nav-about", type: "Navigation", title: "About Rahul", icon: UserIcon, action: () => router.push("/about") },
            { id: "nav-projects", type: "Navigation", title: "All Projects", icon: FolderGit2Icon, action: () => router.push("/projects") },
            { id: "nav-experiences", type: "Navigation", title: "Experiences", icon: BriefcaseIcon, action: () => router.push("/experiences") },
            { id: "nav-contact", type: "Navigation", title: "Contact Me", icon: MailIcon, action: () => router.push("/contact") },
        ];

        const actionItems: PaletteItem[] = [
            { 
                id: "act-resume", 
                type: "Actions", 
                title: "View & Download Resume / CV", 
                icon: FileTextIcon, 
                action: () => window.dispatchEvent(new CustomEvent("open-resume-modal")) 
            },
            { 
                id: "act-resume-drive", 
                type: "Actions", 
                title: "Open Resume on Google Drive", 
                icon: ExternalLinkIcon, 
                action: () => window.open("https://drive.google.com/file/d/1VIxrf3WFbs2MwOmQLaYPH8cLeMOxiTtZ/view?usp=sharing", "_blank") 
            },
            { 
                id: "act-copy-email", 
                type: "Actions", 
                title: copied ? "Email Copied to Clipboard!" : "Copy Email (rahulbiswasaiub@gmail.com)", 
                icon: copied ? CheckIcon : CopyIcon, 
                action: () => {
                    navigator.clipboard.writeText("rahulbiswasaiub@gmail.com");
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                } 
            },
            { 
                id: "act-github", 
                type: "Actions", 
                title: "Open GitHub Profile (@rahulxiao)", 
                icon: ExternalLinkIcon, 
                action: () => window.open("https://github.com/rahulxiao", "_blank") 
            },
            { 
                id: "act-linkedin", 
                type: "Actions", 
                title: "Open LinkedIn Profile", 
                icon: ExternalLinkIcon, 
                action: () => window.open("https://www.linkedin.com/in/rahul-biswas-6a2993232/", "_blank") 
            },
        ];

        const projectItems: PaletteItem[] = projects.map((p) => ({
            id: `proj-${p.id}`,
            type: "Projects",
            title: p.title,
            subtitle: `${p.category} • ${p.technologies.slice(0, 3).join(", ")}`,
            icon: FolderGit2Icon,
            action: () => router.push(`/projects/${p.id}`),
        }));

        const all: PaletteItem[] = [...navItems, ...actionItems, ...projectItems];

        if (!query.trim()) return all;

        const q = query.toLowerCase();
        return all.filter((item) => 
            item.title.toLowerCase().includes(q) || 
            (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
            item.type.toLowerCase().includes(q)
        );
    }, [query, router, copied]);

    const executeItem = (item: typeof items[number]) => {
        item.action();
        if (!item.id.includes("copy")) {
            closePalette();
        }
    };

    // Keyboard navigation within results
    useEffect(() => {
        if (!isOpen) return;

        const handleListNav = (e: KeyboardEvent) => {
            if (e.key === "ArrowDown") {
                e.preventDefault();
                setSelectedIndex((prev) => (prev + 1) % (items.length || 1));
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setSelectedIndex((prev) => (prev - 1 + items.length) % (items.length || 1));
            } else if (e.key === "Enter" && items[selectedIndex]) {
                e.preventDefault();
                executeItem(items[selectedIndex]);
            }
        };

        window.addEventListener("keydown", handleListNav);
        return () => window.removeEventListener("keydown", handleListNav);
    }, [isOpen, items, selectedIndex]);

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 z-[100] flex items-start justify-center pt-[15vh] px-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200"
            onClick={closePalette}
        >
            <div 
                className="w-full max-w-xl rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl shadow-purple-500/10 overflow-hidden animate-in zoom-in-95 duration-200"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Search Bar */}
                <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800">
                    <SearchIcon className="w-5 h-5 text-zinc-400 shrink-0" />
                    <input
                        autoFocus
                        type="text"
                        placeholder="Search projects, pages, commands... (Type or navigate with arrows)"
                        value={query}
                        onChange={(e) => {
                            setQuery(e.target.value);
                            setSelectedIndex(0);
                        }}
                        className="flex-1 bg-transparent text-sm sm:text-base text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none"
                    />
                    <div className="flex items-center gap-1.5">
                        <kbd className="px-2 py-1 text-[10px] font-semibold text-zinc-500 bg-zinc-100 dark:bg-zinc-800 rounded-md border border-zinc-200 dark:border-zinc-700">
                            ESC
                        </kbd>
                    </div>
                </div>

                {/* Results List */}
                <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
                    {items.length === 0 ? (
                        <div className="p-8 text-center text-sm text-zinc-500 dark:text-zinc-400">
                            No matching projects or commands found for "{query}".
                        </div>
                    ) : (
                        items.map((item, idx) => {
                            const Icon = item.icon;
                            const isSelected = selectedIndex === idx;

                            return (
                                <button
                                    key={item.id}
                                    onClick={() => executeItem(item)}
                                    onMouseEnter={() => setSelectedIndex(idx)}
                                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left transition-all ${
                                        isSelected 
                                            ? "bg-purple-600 text-white" 
                                            : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200"
                                    }`}
                                >
                                    <div className="flex items-center gap-3 min-w-0">
                                        <div className={`p-1.5 rounded-lg shrink-0 ${
                                            isSelected 
                                                ? "bg-white/20 text-white" 
                                                : "bg-zinc-100 dark:bg-zinc-800 text-zinc-500 dark:text-zinc-400"
                                        }`}>
                                            <Icon className="w-4 h-4" />
                                        </div>
                                        <div className="min-w-0 truncate">
                                            <p className="text-sm font-medium truncate">{item.title}</p>
                                            {item.subtitle && (
                                                <p className={`text-xs truncate ${isSelected ? "text-white/80" : "text-zinc-400"}`}>
                                                    {item.subtitle}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                    <span className={`text-[10px] font-semibold px-2 py-0.5 rounded-md shrink-0 ml-2 uppercase tracking-wider ${
                                        isSelected 
                                            ? "bg-white/20 text-white" 
                                            : "bg-zinc-100 dark:bg-zinc-800 text-zinc-400"
                                    }`}>
                                        {item.type}
                                    </span>
                                </button>
                            );
                        })
                    )}
                </div>

                {/* Footer hints */}
                <div className="px-4 py-2 bg-zinc-50 dark:bg-zinc-900/60 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-[11px] text-zinc-500 dark:text-zinc-400">
                    <div className="flex items-center gap-3">
                        <span>↑↓ to navigate</span>
                        <span>↵ to select</span>
                    </div>
                    <span>Press Ctrl+K anytime</span>
                </div>
            </div>
        </div>
    );
}
