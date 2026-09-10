"use client";

import React, { useState } from "react";
import { 
    LaptopIcon, 
    MonitorIcon, 
    TerminalIcon, 
    HeadphonesIcon, 
    LayersIcon, 
    CpuIcon, 
    SparklesIcon, 
    DatabaseIcon, 
    FlameIcon 
} from "lucide-react";
import { GlassCard } from "./ui/glass-card";

export function DeveloperSetup() {
    const [isPlaying, setIsPlaying] = useState(true);

    const toolCategories = [
        {
            category: "Primary IDEs & Editors",
            tools: ["VS Code", "JetBrains Rider", "Cursor AI", "Visual Studio"],
            icon: LaptopIcon,
            color: "text-blue-500 bg-blue-500/10",
        },
        {
            category: "Engines & Graphics",
            tools: ["Unreal Engine 5", "OpenGL / GLUT", "Godot", "Figma"],
            icon: CpuIcon,
            color: "text-purple-500 bg-purple-500/10",
        },
        {
            category: "Backend & Databases",
            tools: ["Next.js App Router", "Laravel 11", "NestJS", "PostgreSQL", "MySQL", "Docker"],
            icon: DatabaseIcon,
            color: "text-emerald-500 bg-emerald-500/10",
        },
        {
            category: "Terminal & Utilities",
            tools: ["Windows Terminal", "PowerShell", "Git Bash", "Postman", "Bun / Node.js"],
            icon: TerminalIcon,
            color: "text-pink-500 bg-pink-500/10",
        },
    ];

    return (
        <GlassCard className="p-6 sm:p-8 hover:border-purple-500/30 transition-all">
            {/* Top Bar with Live Audio Visualizer Vibe */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                        <MonitorIcon className="w-5 h-5" />
                    </div>
                    <div>
                        <h4 className="font-bold text-lg text-zinc-900 dark:text-white">
                            Developer Environment & Gear
                        </h4>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400">
                            Hardware, daily drivers & engineering tools
                        </p>
                    </div>
                </div>

                {/* Lo-Fi Music / Coding Status Widget */}
                <div 
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="flex items-center gap-3 px-3.5 py-2 rounded-xl bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 cursor-pointer hover:border-purple-500/40 transition-all select-none"
                    title="Click to toggle visualizer"
                >
                    <HeadphonesIcon className="w-4 h-4 text-purple-500 shrink-0" />
                    <div className="text-left">
                        <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                            Now In The Zone
                        </p>
                        <p className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                            Lo-Fi Coding Beats
                        </p>
                    </div>

                    {/* Animated Equalizer Bars */}
                    <div className="flex items-end gap-0.5 h-4 ml-2">
                        <span className={`w-1 bg-purple-500 rounded-full transition-all duration-300 ${isPlaying ? "animate-pulse h-4" : "h-1"}`}></span>
                        <span className={`w-1 bg-purple-400 rounded-full transition-all duration-200 ${isPlaying ? "animate-pulse h-2.5 [animation-delay:-0.2s]" : "h-1"}`}></span>
                        <span className={`w-1 bg-purple-600 rounded-full transition-all duration-300 ${isPlaying ? "animate-pulse h-3.5 [animation-delay:-0.4s]" : "h-1"}`}></span>
                        <span className={`w-1 bg-pink-500 rounded-full transition-all duration-150 ${isPlaying ? "animate-pulse h-2 [animation-delay:-0.1s]" : "h-1"}`}></span>
                    </div>
                </div>
            </div>

            {/* Tools Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-6">
                {toolCategories.map((cat, idx) => {
                    const Icon = cat.icon;
                    return (
                        <div 
                            key={idx}
                            className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-3"
                        >
                            <div className="flex items-center gap-2">
                                <div className={`p-1.5 rounded-lg ${cat.color}`}>
                                    <Icon className="w-4 h-4" />
                                </div>
                                <h5 className="font-bold text-xs text-zinc-900 dark:text-zinc-100">
                                    {cat.category}
                                </h5>
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                                {cat.tools.map((tool) => (
                                    <span 
                                        key={tool}
                                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/60"
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </GlassCard>
    );
}
