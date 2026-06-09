import { SectionHeading } from "./ui/section-heading";
import { GlassCard } from "./ui/glass-card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { MailIcon, MapPinIcon, PhoneIcon, SendIcon, GithubIcon, LinkedinIcon, TwitterIcon, MessageSquareIcon, SparklesIcon } from "lucide-react";
import { ContactForm } from "./contact-form";

export function ContactSection() {
    return (
        <section id="contact" className="py-32 px-6 sm:px-8 lg:px-12 overflow-hidden relative">
            {/* Background Light Effects */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-[600px] w-[600px] bg-purple-600/10 blur-[120px] rounded-full" />

            <div className="mx-auto max-w-7xl">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-8 items-center">
                    {/* Left Column: Heading, subtitle, social links */}
                    <div className="animate-in fade-in slide-in-from-left-10 duration-700">
                        <SectionHeading
                            title="Get In Touch"
                            subtitle="Have a project in mind or just want to say hello? My inbox is always open. Whether you have a question or just want to connect, I'll try my best to get back to you!"
                            gradient="purple-pink-blue"
                            className="items-center text-center lg:items-start lg:text-left mb-8"
                        />
                        
                        <div className="flex flex-col gap-6 mt-8 items-center lg:items-start">
                            <div className="flex items-center gap-4 text-zinc-600 dark:text-zinc-400 group">
                                <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-600 dark:text-purple-400 transition-transform group-hover:scale-110">
                                    <MailIcon size={24} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-zinc-500 dark:text-zinc-500">Email Me At</p>
                                    <a href="mailto:rahulbiswasaiub@gmail.com" className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                                        rahulbiswasaiub@gmail.com
                                    </a>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap justify-center lg:justify-start gap-6 mt-12">
                            {[
                                { icon: GithubIcon, href: "https://github.com/rahulxiao", label: "GitHub" },
                                { icon: LinkedinIcon, href: "https://www.linkedin.com/in/rahul-biswas-6a2993232/", label: "LinkedIn" },
                                { icon: TwitterIcon, href: "https://x.com/rahulxiao", label: "Twitter" },
                            ].map((item, idx) => (
                                <a
                                    key={idx}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-zinc-500 hover:text-purple-600 dark:text-zinc-400 dark:hover:text-purple-400 transition-colors font-medium border-b border-transparent hover:border-purple-600"
                                >
                                    <item.icon size={18} />
                                    {item.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Right Column: Form */}
                    <div className="w-full max-w-2xl mx-auto lg:max-w-none animate-in fade-in slide-in-from-right-10 duration-1000 delay-200 fill-mode-both">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </section>
    );
}
