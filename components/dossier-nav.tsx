"use client";

import { useEffect, useState } from "react";

// Numbered side menu that highlights the section currently being read.
export function DossierNav({ items }: { items: string[][] }) {
  const [active, setActive] = useState(items[0][0]);

  useEffect(() => {
    const seen = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
        const first = items.find(([id]) => seen.get(id));
        if (first) setActive(first[0]);
      },
      { rootMargin: "-10% 0px -60% 0px" }
    );
    items.forEach(([id]) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <ul className="flex flex-wrap gap-x-5 gap-y-2 lg:block lg:space-y-2">
      {items.map(([id, label], i) => (
        <li key={id}>
          <a
            href={`#${id}`}
            aria-current={active === id ? "true" : undefined}
            className={`label transition-colors hover:text-accent ${active === id ? "!text-accent" : ""}`}
          >
            {String(i + 1).padStart(2, "0")} {label}
          </a>
        </li>
      ))}
    </ul>
  );
}
