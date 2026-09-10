"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
    BotIcon, 
    XIcon, 
    SendIcon, 
    RotateCcwIcon, 
    MinusIcon,
    ChevronRightIcon
} from "lucide-react";

interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: string;
}

const INITIAL_MESSAGES: Message[] = [
    {
        id: "welcome",
        role: "assistant",
        content: "Hello! I am Rahul's AI Assistant. Ask me anything about his projects, skills, education, or contact details.",
        timestamp: "Just now",
    },
];

const SUGGESTIONS = [
    "Tell me about Rahul's projects",
    "What is Rahul's tech stack?",
    "What is his education background?",
    "How can I contact or hire him?",
];

export function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        if (isOpen) {
            scrollToBottom();
            setTimeout(() => inputRef.current?.focus(), 150);
        }
    }, [isOpen, messages]);

    const handleSend = async (textToSend?: string) => {
        const text = (textToSend || input).trim();
        if (!text || isLoading) return;

        const userMsg: Message = {
            id: Date.now().toString(),
            role: "user",
            content: text,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };

        const updatedMessages = [...messages, userMsg];
        setMessages(updatedMessages);
        setInput("");
        setIsLoading(true);

        try {
            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    messages: updatedMessages.map((m) => ({
                        role: m.role,
                        content: m.content,
                    })),
                }),
            });

            const data = await res.json();

            const botReply: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: data.reply || data.error || "Sorry, I couldn't reach the server right now.",
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            };

            setMessages((prev) => [...prev, botReply]);
        } catch (error) {
            console.error("Chat error:", error);
            const errorMsg: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: "An error occurred. Please reach out directly at rahulbiswasaiub@gmail.com.",
                timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            };
            setMessages((prev) => [...prev, errorMsg]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleClearChat = () => {
        setMessages(INITIAL_MESSAGES);
    };

    const formatMessageText = (text: string) => {
        const parts = text.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, index) => {
            if (part.startsWith("**") && part.endsWith("**")) {
                return (
                    <strong key={index} className="font-semibold text-purple-600 dark:text-purple-300">
                        {part.slice(2, -2)}
                    </strong>
                );
            }
            return part;
        });
    };

    return (
        <aside aria-label="AI Portfolio Assistant" className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            {/* Chatbot Window */}
            {isOpen && (
                <div 
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="chatbot-title"
                    className="mb-3 w-[90vw] sm:w-[360px] md:w-[380px] h-[500px] max-h-[75vh] flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 shadow-2xl shadow-purple-950/20 overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-200"
                >
                    {/* Header */}
                    <div className="px-4 py-3 bg-zinc-50 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800/80 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-purple-600/15 text-purple-600 dark:text-purple-400 border border-purple-500/30">
                                <BotIcon className="w-4 h-4" />
                            </div>
                            <div>
                                <h3 id="chatbot-title" className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
                                    AI Assistant
                                </h3>
                                <div className="flex items-center gap-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                                    <span>Online</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-1">
                            <button
                                onClick={handleClearChat}
                                title="Reset conversation"
                                className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                            >
                                <RotateCcwIcon className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setIsOpen(false)}
                                title="Close chat"
                                className="p-1.5 rounded-lg text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100 hover:bg-zinc-200/60 dark:hover:bg-zinc-800 transition-colors"
                            >
                                <MinusIcon className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    {/* Messages Body */}
                    <div className="flex-1 p-4 overflow-y-auto space-y-3 text-sm scroll-smooth">
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`flex items-start gap-2 ${
                                    msg.role === "user" ? "flex-row-reverse" : "flex-row"
                                }`}
                            >
                                <div className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"} max-w-[85%]`}>
                                    <div
                                        className={`px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed break-words ${
                                            msg.role === "user"
                                                ? "bg-purple-600 text-white rounded-tr-xs shadow-sm shadow-purple-600/20"
                                                : "bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 rounded-tl-xs border border-zinc-200/80 dark:border-zinc-800"
                                        }`}
                                    >
                                        <div className="whitespace-pre-wrap">{formatMessageText(msg.content)}</div>
                                    </div>
                                    <span className="text-[10px] text-zinc-400 mt-0.5 px-1">
                                        {msg.timestamp}
                                    </span>
                                </div>
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex items-start gap-2">
                                <div className="px-3.5 py-2.5 rounded-2xl rounded-tl-xs bg-zinc-100 dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800">
                                    <div className="flex items-center gap-1.5">
                                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.3s]"></div>
                                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.15s]"></div>
                                        <div className="w-1.5 h-1.5 rounded-full bg-purple-500 animate-bounce"></div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Suggested prompts (when only 1 message) */}
                        {messages.length === 1 && !isLoading && (
                            <div className="pt-2 space-y-1.5">
                                <p className="text-[11px] text-zinc-400 font-medium px-1">
                                    Suggested questions:
                                </p>
                                {SUGGESTIONS.map((suggestion, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleSend(suggestion)}
                                        className="w-full text-left text-xs px-3.5 py-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 hover:bg-purple-50 dark:hover:bg-purple-950/30 text-zinc-700 dark:text-zinc-300 hover:text-purple-600 dark:hover:text-purple-300 border border-zinc-200/80 dark:border-zinc-800 hover:border-purple-500/40 transition-all flex items-center justify-between group"
                                    >
                                        <span>{suggestion}</span>
                                        <ChevronRightIcon className="w-3.5 h-3.5 text-zinc-400 group-hover:text-purple-500 group-hover:translate-x-0.5 transition-all" />
                                    </button>
                                ))}
                            </div>
                        )}

                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Footer */}
                    <div className="p-3 border-t border-zinc-200 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/50">
                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                handleSend();
                            }}
                            className="flex items-center gap-2"
                        >
                            <input
                                ref={inputRef}
                                type="text"
                                placeholder="Ask something..."
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                disabled={isLoading}
                                className="flex-1 px-3.5 py-2 rounded-xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:border-purple-500 focus:ring-1 focus:ring-purple-500/30 transition-all"
                            />
                            <button
                                type="submit"
                                disabled={!input.trim() || isLoading}
                                className="w-9 h-9 rounded-xl bg-purple-600 hover:bg-purple-500 text-white flex items-center justify-center shrink-0 disabled:opacity-40 hover:scale-105 active:scale-95 transition-all shadow-sm shadow-purple-600/30"
                            >
                                <SendIcon className="w-4 h-4" />
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {/* Round & Aesthetic Trigger Button */}
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                className="w-14 h-14 rounded-full bg-purple-600 hover:bg-purple-500 active:scale-95 text-white shadow-lg shadow-purple-600/25 border border-purple-400/20 hover:border-purple-400/40 flex items-center justify-center transition-all duration-200"
                aria-label={isOpen ? "Close Chatbot" : "Open Chatbot"}
            >
                {isOpen ? (
                    <XIcon className="w-5 h-5 transition-transform" />
                ) : (
                    <BotIcon className="w-6 h-6 transition-transform" />
                )}
            </button>
        </aside>
    );
}
