"use client";

export function ThemeToggle() {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };
  return (
    <button onClick={toggle} aria-label="Toggle light and dark theme" className="label hover:text-accent transition-colors cursor-pointer">
      Theme ◐
    </button>
  );
}
