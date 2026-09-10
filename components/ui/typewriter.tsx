"use client";

import React, { useEffect, useState } from "react";

export interface TypewriterProps {
  words: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
  textClassName?: string;
  cursorClassName?: string;
}

export function Typewriter({
  words,
  typingSpeed = 70,
  deletingSpeed = 35,
  pauseDuration = 2200,
  className = "",
  textClassName = "",
  cursorClassName = "",
}: TypewriterProps) {
  const [wordIndex, setWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState(words[0] || "");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(true);

  useEffect(() => {
    if (!words.length) return;

    const currentFullWord = words[wordIndex % words.length];

    if (isPaused) {
      const pauseTimer = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseDuration);
      return () => clearTimeout(pauseTimer);
    }

    if (isDeleting) {
      if (currentText.length > 0) {
        const deleteTimer = setTimeout(() => {
          setCurrentText(currentFullWord.slice(0, currentText.length - 1));
        }, deletingSpeed);
        return () => clearTimeout(deleteTimer);
      } else {
        setIsDeleting(false);
        setWordIndex((prev) => (prev + 1) % words.length);
        return;
      }
    } else {
      if (currentText.length < currentFullWord.length) {
        const typeTimer = setTimeout(() => {
          setCurrentText(currentFullWord.slice(0, currentText.length + 1));
        }, typingSpeed);
        return () => clearTimeout(typeTimer);
      } else {
        setIsPaused(true);
        return;
      }
    }
  }, [currentText, isDeleting, isPaused, wordIndex, words, typingSpeed, deletingSpeed, pauseDuration]);

  return (
    <span className={`inline-flex items-center ${className}`}>
      <span className={`inline-block ${textClassName}`}>{currentText}</span>
      <span
        aria-hidden="true"
        className={`inline-block w-[3px] sm:w-[4px] h-[1.15em] ml-2 rounded-full animate-blink shadow-[0_0_12px_rgba(168,85,247,0.7)] ${
          cursorClassName || "bg-gradient-to-b from-purple-500 to-pink-500 dark:from-purple-400 dark:to-cyan-400"
        }`}
      />
    </span>
  );
}
