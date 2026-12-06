import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects-data";

export const shortTitle = (t: string) => t.split(" - ")[0];

// Index-style list: number, title, stack, category. Desktop hover reveals a screenshot.
export function WorkList({ items }: { items: Project[] }) {
  return (
    <ol className="border-b border-line">
      {items.map((p, i) => (
        <li key={p.id} className="group relative border-t border-line">
          <Link
            href={`/projects/${p.id}`}
            className="grid grid-cols-[2.5rem_1fr_auto] md:grid-cols-[4rem_1fr_14rem_7rem] items-baseline gap-x-4 py-5 md:py-6"
          >
            <span className="label">{String(i + 1).padStart(2, "0")}</span>
            <span className="font-display text-3xl md:text-5xl leading-none transition-colors group-hover:text-accent group-hover:italic">
              {shortTitle(p.title)}
            </span>
            <span className="label hidden md:block truncate">{p.technologies.slice(0, 3).join(" · ")}</span>
            <span className="label text-right">{p.category}</span>
          </Link>
          {p.image && (
            <div
              aria-hidden
              className="pointer-events-none absolute right-52 top-1/2 z-10 hidden aspect-[4/3] w-72 -translate-y-1/2 overflow-hidden border border-line opacity-0 transition-opacity group-hover:opacity-100 md:block"
            >
              <Image src={p.image} alt="" fill sizes="288px" className="object-cover" />
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
