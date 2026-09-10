"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { 
    ChevronLeftIcon, 
    ChevronRightIcon, 
    XIcon, 
    ImagesIcon, 
    LayersIcon 
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectGalleryProps {
    images: string[];
    title: string;
}

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

    const isOpen = selectedIndex !== null;

    const handlePrev = useCallback(() => {
        if (selectedIndex === null) return;
        setSelectedIndex((prev) => (prev! === 0 ? images.length - 1 : prev! - 1));
    }, [selectedIndex, images.length]);

    const handleNext = useCallback(() => {
        if (selectedIndex === null) return;
        setSelectedIndex((prev) => (prev! === images.length - 1 ? 0 : prev! + 1));
    }, [selectedIndex, images.length]);

    const handleClose = () => {
        setSelectedIndex(null);
    };

    // Keyboard navigation
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") handleClose();
            if (e.key === "ArrowLeft") handlePrev();
            if (e.key === "ArrowRight") handleNext();
        };

        window.addEventListener("keydown", handleKeyDown);
        // Lock body scroll when popup is open
        document.body.style.overflow = "hidden";

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            document.body.style.overflow = "unset";
        };
    }, [isOpen, handlePrev, handleNext]);

    if (!images || images.length === 0) return null;

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="font-bold flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
                    <LayersIcon className="w-4 h-4 text-purple-500" />
                    Project Gallery
                </h3>
                <span className="text-xs text-zinc-500 dark:text-zinc-400">
                    {images.length} {images.length === 1 ? "Image" : "Images"}
                </span>
            </div>

            {/* Stacked Cards Preview Deck */}
            <div
                onClick={() => setSelectedIndex(0)}
                className="relative h-56 w-full cursor-pointer group select-none flex items-center justify-center my-4"
                title="Click to open image viewer"
            >
                {/* Third card in stack (deepest) */}
                {images.length > 2 && (
                    <div 
                        className="absolute inset-0 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-md transform translate-y-3 scale-90 rotate-3 transition-transform duration-300 group-hover:translate-y-5 group-hover:rotate-6 group-hover:scale-92 opacity-60"
                    >
                        <Image 
                            src={images[2]} 
                            alt={`${title} preview 3`} 
                            fill 
                            className="object-cover opacity-70" 
                        />
                    </div>
                )}

                {/* Second card in stack */}
                {images.length > 1 && (
                    <div 
                        className="absolute inset-0 rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 shadow-md transform translate-y-1.5 scale-95 -rotate-2 transition-transform duration-300 group-hover:translate-y-2.5 group-hover:-rotate-4 group-hover:scale-96 opacity-80"
                    >
                        <Image 
                            src={images[1]} 
                            alt={`${title} preview 2`} 
                            fill 
                            className="object-cover opacity-80" 
                        />
                    </div>
                )}

                {/* Front active card */}
                <div 
                    className="absolute inset-0 rounded-2xl overflow-hidden border border-zinc-300 dark:border-zinc-700 bg-zinc-200 dark:bg-zinc-900 shadow-xl transform transition-transform duration-300 group-hover:scale-[1.02] group-hover:-translate-y-1"
                >
                    <Image 
                        src={images[0]} 
                        alt={`${title} preview main`} 
                        fill 
                        className="object-cover" 
                        priority
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />

                    {/* Stack count badge */}
                    <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-zinc-950/80 backdrop-blur-md text-white text-xs font-semibold flex items-center gap-1.5 shadow-lg border border-white/10 group-hover:border-purple-500/50 transition-colors">
                        <ImagesIcon className="w-3.5 h-3.5 text-purple-400" />
                        <span>{images.length} Photos • View Gallery</span>
                    </div>
                </div>
            </div>

            <p className="text-xs text-center text-zinc-400 dark:text-zinc-500">
                Click stack to browse full gallery with navigation
            </p>

            {/* Fullscreen Popup Lightbox Modal */}
            <AnimatePresence>
                {isOpen && selectedIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="fixed inset-0 z-50 flex flex-col bg-black/95 backdrop-blur-xl p-4 sm:p-6"
                        onClick={handleClose}
                    >
                        {/* Top Controls Bar */}
                        <div 
                            className="flex items-center justify-between w-full max-w-6xl mx-auto z-10 py-2"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center gap-3">
                                <span className="px-3 py-1 rounded-full bg-white/10 text-white text-xs font-semibold tracking-wide border border-white/15">
                                    {selectedIndex + 1} / {images.length}
                                </span>
                                <h4 className="text-sm font-medium text-zinc-300 truncate max-w-xs sm:max-w-md">
                                    {title}
                                </h4>
                            </div>

                            <button
                                onClick={handleClose}
                                aria-label="Close image popup"
                                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors border border-white/15 active:scale-95"
                            >
                                <XIcon className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Center Stage: Image + Navigation Arrows */}
                        <div 
                            className="relative flex-1 flex items-center justify-center w-full max-w-6xl mx-auto my-auto overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Left Navigation Arrow */}
                            <button
                                onClick={handlePrev}
                                aria-label="Previous image"
                                className="absolute left-2 sm:left-4 z-20 w-12 h-12 rounded-full bg-zinc-900/80 hover:bg-purple-600 text-white flex items-center justify-center shadow-2xl transition-all border border-white/15 hover:scale-110 active:scale-90"
                            >
                                <ChevronLeftIcon className="w-6 h-6" />
                            </button>

                            {/* Main Active Image with slide/fade animation */}
                            <motion.div
                                key={selectedIndex}
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.2 }}
                                className="relative w-full h-[60vh] sm:h-[70vh] flex items-center justify-center"
                            >
                                <Image
                                    src={images[selectedIndex]}
                                    alt={`${title} screenshot ${selectedIndex + 1}`}
                                    fill
                                    className="object-contain select-none"
                                    priority
                                />
                            </motion.div>

                            {/* Right Navigation Arrow */}
                            <button
                                onClick={handleNext}
                                aria-label="Next image"
                                className="absolute right-2 sm:right-4 z-20 w-12 h-12 rounded-full bg-zinc-900/80 hover:bg-purple-600 text-white flex items-center justify-center shadow-2xl transition-all border border-white/15 hover:scale-110 active:scale-90"
                            >
                                <ChevronRightIcon className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Bottom Thumbnail Strip */}
                        <div 
                            className="w-full max-w-4xl mx-auto py-3 z-10 flex items-center justify-center gap-3 overflow-x-auto"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {images.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedIndex(idx)}
                                    className={`relative w-16 sm:w-20 aspect-video rounded-lg overflow-hidden border-2 transition-all shrink-0 ${
                                        selectedIndex === idx 
                                            ? "border-purple-500 scale-105 shadow-md shadow-purple-500/40 opacity-100" 
                                            : "border-white/20 opacity-50 hover:opacity-80"
                                    }`}
                                >
                                    <Image 
                                        src={img} 
                                        alt={`Thumbnail ${idx + 1}`} 
                                        fill 
                                        className="object-cover" 
                                    />
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
