"use client";

import { SectionHeading } from "./ui/section-heading";
import { GlassCard } from "./ui/glass-card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
    Code2Icon,
    Gamepad2Icon,
    CpuIcon,
    SparklesIcon,
    GraduationCapIcon,
    AwardIcon,
    CompassIcon,
    HeartHandshakeIcon,
    FileTextIcon
} from "lucide-react";

export function AboutSection() {
    const stats = [
        { label: "Years Experience", value: "1+" },
        { label: "Projects Completed", value: "12+" },
        { label: "Technologies & Frameworks", value: "15+" },
        { label: "Fest & Showcase Honors", value: "2" },
    ];

    const principles = [
        {
            icon: Code2Icon,
            title: "Scalable Full-Stack Engineering",
            description: "Building production-grade web platforms with Next.js, Laravel, and NestJS, prioritizing clean code architecture, type safety, and robust RESTful APIs.",
        },
        {
            icon: Gamepad2Icon,
            title: "Interactive Game Mechanics",
            description: "Passionate about 2D & 3D graphics rendering, shaders, and physics in Unreal Engine, OpenGL, and Godot to deliver engaging, responsive user interactions.",
        },
        {
            icon: CpuIcon,
            title: "Performance & Optimization",
            description: "Writing lightweight algorithms and optimizing database queries in PostgreSQL and MySQL to ensure low latency and high reliability under load.",
        },
        {
            icon: SparklesIcon,
            title: "Modern Design & Aesthetics",
            description: "Designing seamless, accessible interfaces with Tailwind CSS and Framer Motion that combine visual elegance with intuitive usability.",
        },
    ];

    return (
        <section id="about" className="py-20 px-6 sm:px-8 lg:px-12 relative overflow-hidden">
            <div className="mx-auto max-w-7xl">
                <SectionHeading
                    title="About Me"
                    subtitle="Crafting high-performance digital experiences across web engineering and game development."
                    gradient="purple-pink-blue"
                />

                {/* Main Story & Stats */}
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start mb-16">
                    {/* Left Bio */}
                    <div className="lg:col-span-7 space-y-6">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-600 dark:text-purple-400 text-xs font-semibold">
                            <GraduationCapIcon className="w-4 h-4" />
                            <span>BSc in CSE • American International University-Bangladesh</span>
                        </div>

                        <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-white leading-tight">
                            I'm Rahul Biswas — a Full-Stack Engineer and Game Developer driven by curiosity and clean design.
                        </h3>

                        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            My journey began with a curiosity about how software and interactive worlds are engineered behind the screen. Over the years, that curiosity has grown into building production-ready web apps, scalable CRM systems, and real-time game simulations.
                        </p>

                        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Through hands-on experience as a <strong>Contract Game Developer at Deepchain Labs</strong> and a <strong>Full Stack Developer Intern</strong>, I've worked across modern frontend frameworks (Next.js, React), backend ecosystems (Laravel, NestJS, Node.js), and game engines (Unreal Engine 5, OpenGL, C#).
                        </p>

                        <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 leading-relaxed">
                            Whether creating a full-scale multi-tenant SaaS, architecting complex business logic, or building custom arcade graphics from scratch, my focus is always on delivering fast, elegant, and maintainable software.
                        </p>

                        {/* Badges & Accolades */}
                        <div className="pt-2 space-y-3">
                            <p className="text-xs font-bold text-zinc-400 uppercase tracking-wider">
                                Honors & Recognitions
                            </p>
                            <div className="flex flex-wrap gap-2.5">
                                <Badge variant="secondary" className="bg-purple-500/10 text-purple-600 dark:text-purple-400 border border-purple-500/20 px-3 py-1 text-xs">
                                    🏆 1st Runner-Up – App Showcasing (AIUB CS Fest 2024)
                                </Badge>
                                <Badge variant="secondary" className="bg-blue-500/10 text-blue-600 dark:text-blue-400 border border-blue-500/20 px-3 py-1 text-xs">
                                    🎖️ Finalist – NWE Project Showcasing (NWU CS Fest 2025)
                                </Badge>
                            </div>
                        </div>
                    </div>

                    {/* Right Stats & Highlights */}
                    <div className="lg:col-span-5 flex flex-col gap-4">
                        <div className="grid grid-cols-2 gap-4">
                            {stats.map((stat) => (
                                <GlassCard key={stat.label} className="p-6 flex flex-col items-center justify-center text-center hover:border-purple-500/30 transition-all">
                                    <span className="text-3xl sm:text-4xl font-black bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-1">
                                        {stat.value}
                                    </span>
                                    <span className="text-xs sm:text-sm font-medium text-zinc-600 dark:text-zinc-400">
                                        {stat.label}
                                    </span>
                                </GlassCard>
                            ))}
                        </div>

                        <div className="p-6 rounded-2xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200 dark:border-zinc-800 space-y-3">
                            <h4 className="text-sm font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
                                <CompassIcon className="w-4 h-4 text-purple-500" />
                                Quick Facts
                            </h4>
                            <ul className="space-y-2 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0"></span>
                                    <span>Based in <strong>Dhaka / Khulna, Bangladesh</strong> (Available for Remote Worldwide)</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0"></span>
                                    <span>Core Language Focus: <strong>TypeScript, C#, PHP, C++, Java</strong></span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0"></span>
                                    <span>Interests: Multi-tenant SaaS, Game Engine Architecture, AI Integrations</span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="w-1.5 h-1.5 rounded-full bg-purple-500 shrink-0"></span>
                                    <span>Status: <strong>Open for Full-Time, Contract, & Freelance Roles</strong></span>
                                </li>
                            </ul>
                            <div className="pt-2">
                                <Button
                                    size="sm"
                                    onClick={() => window.dispatchEvent(new CustomEvent("open-resume-modal"))}
                                    className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-sm rounded-xl text-xs gap-2 py-2 cursor-pointer transition-all hover:scale-[1.02]"
                                >
                                    <FileTextIcon className="w-3.5 h-3.5" />
                                    View & Download Resume / CV
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Core Pillars / Philosophy */}
                <div className="mt-12 pt-12 border-t border-zinc-200/80 dark:border-zinc-800/80">
                    <div className="text-center max-w-2xl mx-auto mb-12">
                        <h3 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mb-3">
                            How I Build & What I Value
                        </h3>
                        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                            Engineering isn't just about making things work — it's about making them resilient, intuitive, and enjoyable to use.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {principles.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <GlassCard key={idx} className="p-6 flex flex-col justify-between hover:border-purple-500/30 transition-all">
                                    <div>
                                        <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center mb-4 border border-purple-500/20">
                                            <Icon className="w-5 h-5" />
                                        </div>
                                        <h4 className="font-bold text-base text-zinc-900 dark:text-zinc-100 mb-2">
                                            {item.title}
                                        </h4>
                                        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                                            {item.description}
                                        </p>
                                    </div>
                                </GlassCard>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
