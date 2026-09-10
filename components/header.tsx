"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { GradientText } from "@/components/ui/gradient-text";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { MobileMenu } from "@/components/ui/mobile-menu";
import Link from "next/link";
import Image from "next/image";
import { SearchIcon, FileTextIcon, CommandIcon } from "lucide-react";

const navItems = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Experiences", href: "/experiences" },
    { label: "Contact", href: "/contact" },
];

export function Header() {
    const [isMac, setIsMac] = useState(false);

    useEffect(() => {
        setIsMac(typeof window !== "undefined" && /(Mac|iPhone|iPod|iPad)/i.test(navigator.userAgent));
    }, []);

    return (
        <header className="sticky top-4 z-50 w-full">
            {/* Center wrapper */}
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Rounded floating bar */}
                <div className="relative flex h-16 items-center justify-between rounded-full border border-zinc-200/60 bg-white/60 px-6 backdrop-blur-xl shadow-lg shadow-purple-500/10 transition-all dark:border-zinc-800/60 dark:bg-zinc-950/60">

                    {/* Soft glow */}
                    <div className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-gradient-to-r from-purple-500/10 via-blue-500/10 to-transparent blur-xl" />

                    {/* Brand / Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-purple-600 via-indigo-500 to-blue-500 p-0.5 shadow-md shadow-purple-500/20 transition-transform duration-300 group-hover:scale-105">
                            <div className="flex h-full w-full items-center justify-center rounded-full bg-white dark:bg-zinc-950 overflow-hidden">
                                <Image
                                    src="/image/logo.png"
                                    alt="Rahul Biswas"
                                    width={36}
                                    height={36}
                                    className="h-full w-full object-cover"
                                />
                            </div>
                        </div>
                        <div className="flex flex-col">
                            <span className="font-bold text-sm sm:text-base tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                                Rahul Biswas
                                <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-pulse" title="Available for work" />
                            </span>
                            <span className="text-[10px] text-zinc-500 dark:text-zinc-400 font-medium">
                                Full-Stack & Game Dev
                            </span>
                        </div>
                    </Link>

                    {/* Navigation Items (Desktop) */}
                    <div className="hidden items-center gap-1 md:flex">
                        {navItems.map((item) => (
                            <Link
                                key={item.label}
                                href={item.href}
                                className="relative rounded-full px-4 py-1.5 text-xs lg:text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 group"
                            >
                                {item.label}
                                <span className="absolute -bottom-1 left-1/2 h-[2px] w-0 -translate-x-1/2 bg-gradient-to-r from-purple-600 to-blue-600 transition-all duration-300 group-hover:w-full" />
                            </Link>
                        ))}
                    </div>

                    {/* Right Actions */}
                    <div className="flex items-center gap-2 sm:gap-3">
                        {/* Command Palette Trigger */}
                        <button
                            onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
                            className="hidden lg:flex items-center gap-2.5 px-3.5 py-1.5 rounded-full text-xs font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-zinc-100 bg-zinc-100/90 dark:bg-zinc-900/90 border border-zinc-200/80 dark:border-zinc-800/80 hover:border-purple-500/40 transition-all cursor-pointer shadow-xs"
                            title="Search projects, pages, or commands (Ctrl+K / ⌘K)"
                        >
                            <SearchIcon className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                            <span>Search...</span>
                            <kbd className="inline-flex items-center gap-1 px-1.5 py-0.5 text-[10px] font-medium font-mono text-zinc-500 dark:text-zinc-400 bg-white dark:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-700 shadow-xs select-none">
                                {isMac ? (
                                    <>
                                        <CommandIcon className="w-2.5 h-2.5" />
                                        <span className="font-semibold">K</span>
                                    </>
                                ) : (
                                    <>
                                        <span className="text-[10px]">Ctrl</span>
                                        <span className="text-zinc-400 text-[9px]">+</span>
                                        <span className="font-semibold">K</span>
                                    </>
                                )}
                            </kbd>
                        </button>

                        {/* Resume / CV Trigger */}
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => window.dispatchEvent(new CustomEvent("open-resume-modal"))}
                            className="hidden sm:flex rounded-full text-xs px-3.5 border-zinc-200 dark:border-zinc-800 hover:border-purple-500/40"
                        >
                            <FileTextIcon className="w-3.5 h-3.5 mr-1" />
                            Resume
                        </Button>

                        <ThemeToggle />

                        <Link href="/contact">
                            <Button
                                size="sm"
                                className="hidden rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-5 text-white shadow-md shadow-purple-500/30 transition-all hover:scale-105 hover:shadow-lg md:flex"
                            >
                                Hire Me
                            </Button>
                        </Link>

                        <MobileMenu navItems={navItems} />
                    </div>
                </div>
            </div>
        </header>
    );
}
