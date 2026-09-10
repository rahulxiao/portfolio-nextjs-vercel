"use client";

import React, { useState, useEffect } from "react";
import { 
    GithubIcon, 
    StarIcon, 
    GitForkIcon, 
    Code2Icon, 
    ExternalLinkIcon, 
    RadioIcon, 
    FlameIcon,
    SparklesIcon
} from "lucide-react";
import { GlassCard } from "./ui/glass-card";

interface GithubRepo {
    name: string;
    description: string;
    html_url: string;
    stargazers_count: number;
    language: string;
    updated_at: string;
}

export function GithubActivity() {
    const [repos, setRepos] = useState<GithubRepo[]>([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ public_repos: 18, followers: 8 });
    const [snakeMode, setSnakeMode] = useState<"dark" | "light" | "ocean">("dark");

    useEffect(() => {
        const fetchGithub = async () => {
            try {
                const [userRes, reposRes] = await Promise.all([
                    fetch("https://api.github.com/users/rahulxiao"),
                    fetch("https://api.github.com/users/rahulxiao/repos?sort=updated&per_page=4")
                ]);

                if (userRes.ok) {
                    const userData = await userRes.json();
                    setStats({
                        public_repos: userData.public_repos || 18,
                        followers: userData.followers || 8,
                    });
                }

                if (reposRes.ok) {
                    const reposData = await reposRes.json();
                    if (Array.isArray(reposData)) {
                        setRepos(reposData.slice(0, 4));
                    }
                }
            } catch (err) {
                console.error("GitHub fetch fallback:", err);
            } finally {
                setLoading(false);
            }
        };

        fetchGithub();
    }, []);

    const languages = [
        { name: "TypeScript / JS", percent: "42%", color: "bg-blue-500" },
        { name: "C# / C++", percent: "28%", color: "bg-purple-500" },
        { name: "PHP / Laravel", percent: "18%", color: "bg-pink-500" },
        { name: "Java & Others", percent: "12%", color: "bg-emerald-500" },
    ];

    const radarItems = [
        { status: "Active Focus", label: "Next.js 15 & Laravel CRM", tag: "Production", color: "text-emerald-500 bg-emerald-500/10 border-emerald-500/20" },
        { status: "Exploring", label: "OpenRouter & AI Agents", tag: "AI Tech", color: "text-purple-500 bg-purple-500/10 border-purple-500/20" },
        { status: "Game Mechanics", label: "Unreal Engine 5 & C++", tag: "Graphics", color: "text-blue-500 bg-blue-500/10 border-blue-500/20" },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* GitHub Live Card */}
                <GlassCard className="lg:col-span-7 p-6 flex flex-col justify-between hover:border-purple-500/30 transition-all">
                    <div>
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="p-2.5 rounded-xl bg-zinc-900 text-white dark:bg-white dark:text-zinc-900">
                                    <GithubIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-base text-zinc-900 dark:text-white flex items-center gap-2">
                                        GitHub Activity
                                        <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-500 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                            Active
                                        </span>
                                    </h4>
                                    <a 
                                        href="https://github.com/rahulxiao" 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="text-xs text-zinc-500 hover:text-purple-500 transition-colors"
                                    >
                                        @rahulxiao
                                    </a>
                                </div>
                            </div>

                            <a
                                href="https://github.com/rahulxiao?tab=repositories"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:underline flex items-center gap-1"
                            >
                                View All <ExternalLinkIcon className="w-3 h-3" />
                            </a>
                        </div>

                        {/* Language Distribution Bar */}
                        <div className="space-y-2 mb-6">
                            <div className="flex justify-between text-xs font-medium text-zinc-500 dark:text-zinc-400">
                                <span>Code Distribution</span>
                                <span>15+ Repositories</span>
                            </div>
                            <div className="h-2.5 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden flex gap-0.5">
                                <div className="h-full bg-blue-500 w-[42%]" title="TypeScript / JS 42%"></div>
                                <div className="h-full bg-purple-500 w-[28%]" title="C# / C++ 28%"></div>
                                <div className="h-full bg-pink-500 w-[18%]" title="PHP / Laravel 18%"></div>
                                <div className="h-full bg-emerald-500 w-[12%]" title="Java 12%"></div>
                            </div>
                            <div className="flex flex-wrap gap-3 pt-1 text-[11px] text-zinc-600 dark:text-zinc-400">
                                {languages.map((l) => (
                                    <span key={l.name} className="flex items-center gap-1.5">
                                        <span className={`w-2 h-2 rounded-full ${l.color}`}></span>
                                        <span>{l.name}</span>
                                        <span className="text-zinc-400 font-semibold">{l.percent}</span>
                                    </span>
                                ))}
                            </div>
                        </div>

                        {/* Recent Repositories Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                            {(repos.length > 0 ? repos : [
                                { name: "Full-SaaS-project", description: "Multi-tenant SaaS portfolio & e-commerce platform", html_url: "https://github.com/rahulxiao/Full-SaaS-project", stargazers_count: 2, language: "TypeScript" },
                                { name: "Personal-Finance-Tracker", description: "FinanceFlow tracker with detailed budgeting", html_url: "https://github.com/rahulxiao/Personal-Finance-Tracker", stargazers_count: 1, language: "PHP" },
                                { name: "arcade3in1", description: "C++ OpenGL classic arcade bundle", html_url: "https://github.com/rahulxiao/arcade3in1", stargazers_count: 1, language: "C++" },
                                { name: "ThePassword", description: "Lightweight browser password manager", html_url: "https://github.com/rahulxiao/ThePassword", stargazers_count: 1, language: "JavaScript" },
                            ]).slice(0, 4).map((repo) => (
                                <a
                                    key={repo.name}
                                    href={repo.html_url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 hover:border-purple-500/40 hover:bg-purple-50/20 dark:hover:bg-purple-950/20 transition-all flex flex-col justify-between group"
                                >
                                    <div>
                                        <div className="flex items-center justify-between mb-1">
                                            <p className="font-bold text-xs text-zinc-900 dark:text-zinc-100 group-hover:text-purple-500 transition-colors truncate">
                                                {repo.name}
                                            </p>
                                            <ExternalLinkIcon className="w-3 h-3 text-zinc-400 group-hover:text-purple-500 shrink-0" />
                                        </div>
                                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                                            {repo.description || "Open source project repository by Rahul Biswas."}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-3 mt-2 text-[10px] text-zinc-400 font-medium">
                                        <span>{repo.language || "Code"}</span>
                                        <span className="flex items-center gap-0.5">
                                            <StarIcon className="w-3 h-3" /> {repo.stargazers_count || 1}
                                        </span>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </div>
                </GlassCard>

                {/* Tech Radar Card */}
                <GlassCard className="lg:col-span-5 p-6 flex flex-col justify-between hover:border-purple-500/30 transition-all">
                    <div>
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2.5">
                                <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                                    <RadioIcon className="w-5 h-5 animate-pulse" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-base text-zinc-900 dark:text-white">
                                        Tech Radar
                                    </h4>
                                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                        Current engineering trajectory
                                    </p>
                                </div>
                            </div>
                        </div>

                        <p className="text-xs text-zinc-600 dark:text-zinc-400 mb-4 leading-relaxed">
                            Technologies and technical domains I am actively architecting with and exploring in current production workflows:
                        </p>

                        <div className="space-y-3">
                            {radarItems.map((item, idx) => (
                                <div 
                                    key={idx}
                                    className="p-3.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 flex items-center justify-between"
                                >
                                    <div>
                                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider block">
                                            {item.status}
                                        </span>
                                        <p className="text-xs font-bold text-zinc-900 dark:text-zinc-100 mt-0.5">
                                            {item.label}
                                        </p>
                                    </div>
                                    <span className={`text-[10px] font-semibold px-2 py-1 rounded-md border ${item.color}`}>
                                        {item.tag}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
                        <span className="flex items-center gap-1">
                            <FlameIcon className="w-3.5 h-3.5 text-orange-500" /> Continuous Learning
                        </span>
                        <span>Updated Weekly</span>
                    </div>
                </GlassCard>
            </div>

            {/* Snake Eating My Contributions Section */}
            <GlassCard className="p-6 sm:p-7 hover:border-purple-500/30 transition-all overflow-hidden relative group">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-5">
                    <div className="flex items-center gap-3">
                        <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xl">
                            🐍
                        </div>
                        <div>
                            <h4 className="font-bold text-lg text-zinc-900 dark:text-white flex items-center gap-2">
                                Snake Eating My Contributions
                                <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20">
                                    Animated
                                </span>
                            </h4>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400">
                                Live GitHub contribution grid snake updated continuously via GitHub Actions
                            </p>
                        </div>
                    </div>

                    {/* Mode toggles */}
                    <div className="flex items-center gap-1.5 bg-zinc-100 dark:bg-zinc-900/80 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800">
                        <button
                            onClick={() => setSnakeMode("dark")}
                            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                                snakeMode === "dark"
                                    ? "bg-purple-600 text-white shadow-sm"
                                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                            }`}
                        >
                            Snake Dark
                        </button>
                        <button
                            onClick={() => setSnakeMode("light")}
                            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                                snakeMode === "light"
                                    ? "bg-purple-600 text-white shadow-sm"
                                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                            }`}
                        >
                            Snake Light
                        </button>
                        <button
                            onClick={() => setSnakeMode("ocean")}
                            className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                                snakeMode === "ocean"
                                    ? "bg-purple-600 text-white shadow-sm"
                                    : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                            }`}
                        >
                            Ocean 🌊
                        </button>
                    </div>
                </div>

                {/* Animated Display Container */}
                <div className="w-full rounded-2xl bg-zinc-950 p-4 sm:p-6 border border-zinc-800/80 flex items-center justify-center overflow-x-auto shadow-inner min-h-[140px]">
                    <img
                        key={snakeMode}
                        src={
                            snakeMode === "ocean"
                                ? "https://raw.githubusercontent.com/rahulxiao/rahulxiao/output/ocean.gif"
                                : snakeMode === "light"
                                ? "https://raw.githubusercontent.com/rahulxiao/rahulxiao/output/github-snake.svg"
                                : "https://raw.githubusercontent.com/rahulxiao/rahulxiao/output/github-snake-dark.svg"
                        }
                        alt="Snake Eating Rahul Biswas's GitHub Contributions"
                        className="w-full max-w-4xl h-auto object-contain select-none pointer-events-none"
                        loading="lazy"
                    />
                </div>

                {/* Bottom Stats & Repo Link */}
                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-500 dark:text-zinc-400">
                    <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                        <span>Auto-generated daily via <code className="text-zinc-700 dark:text-zinc-300 font-mono text-[11px]">Platane/snk</code> workflow</span>
                    </div>
                    <a
                        href="https://github.com/rahulxiao"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 text-purple-600 dark:text-purple-400 hover:underline font-medium"
                    >
                        <span>Follow on GitHub (@rahulxiao)</span>
                        <ExternalLinkIcon className="w-3 h-3" />
                    </a>
                </div>
            </GlassCard>
        </div>
    );
}
