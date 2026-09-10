"use client";

import { Button } from "./ui/button";
import { SendIcon, CheckCircle2Icon, AlertCircleIcon } from "lucide-react";
import { GlassCard } from "./ui/glass-card";
import { useContactForm } from "@/hooks/use-contact-form";

export function ContactForm() {
    const { formData, status, errors, errorMessage, handleChange, handleSubmit } = useContactForm();
    
    const isSubmitting = status === "loading";
    const isSubmitted = status === "success";
    const isError = status === "error";

    return (
        <GlassCard className="p-8 md:p-10 w-full max-w-2xl mx-auto text-left relative overflow-hidden">
            <div className="absolute top-0 right-0 w-40 h-40 bg-purple-500/10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute bottom-0 left-0 w-40 h-40 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
            
            <h3 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100">Send me a message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            Name
                        </label>
                        <input
                            id="name"
                            name="name"
                            type="text"
                            required
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                        />
                        {errors.name && <p className="text-xs text-red-500">{errors.name[0]}</p>}
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                            Email
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            required
                            placeholder="john@example.com"
                            value={formData.email}
                            onChange={handleChange}
                            className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                        />
                        {errors.email && <p className="text-xs text-red-500">{errors.email[0]}</p>}
                    </div>
                </div>
                
                <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                        Message
                    </label>
                    <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        placeholder="Hello, I'd like to talk about..."
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-white/50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-purple-500 transition-all resize-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
                    />
                    {errors.message && <p className="text-xs text-red-500">{errors.message[0]}</p>}
                </div>

                {isError && !errors.name && !errors.email && !errors.message && (
                    <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-xl flex items-center gap-2 text-red-500 text-sm">
                        <AlertCircleIcon className="w-4 h-4 shrink-0" />
                        <span>{errorMessage || "Something went wrong. Please check your config and try again."}</span>
                    </div>
                )}
                
                <Button
                    type="submit"
                    disabled={isSubmitting || isSubmitted}
                    className={`w-full h-14 text-lg font-bold rounded-xl transition-all duration-300 ${
                        isSubmitted 
                            ? "bg-green-500 hover:bg-green-600 text-white" 
                            : isError 
                            ? "bg-red-500 hover:bg-red-600 text-white"
                            : "bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white shadow-lg shadow-purple-500/25"
                    }`}
                >
                    {isSubmitting ? (
                        <div className="flex items-center gap-2">
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Sending...
                        </div>
                    ) : isSubmitted ? (
                        <div className="flex items-center gap-2">
                            <CheckCircle2Icon className="w-5 h-5" />
                            Message Sent Successfully!
                        </div>
                    ) : (
                        <div className="flex items-center gap-2">
                            <SendIcon className="w-5 h-5" />
                            {isError ? "Try Again" : "Send Message"}
                        </div>
                    )}
                </Button>
            </form>
        </GlassCard>
    );
}
