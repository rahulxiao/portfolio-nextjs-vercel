import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/lib/projects-data";
import { shortTitle } from "@/lib/utils";
import { Tilt } from "./tilt";

// Screenshot is always visible; the whole card links to the project page.
export function ProjectCard({ p, priority = false }: { p: Project; priority?: boolean }) {
  return (
    <Tilt max={6} scale={1.02}>
    <Link href={`/projects/${p.id}`} className="group block border border-line bg-paper transition-[border-color,box-shadow] hover:border-accent hover:shadow-[0_20px_36px_-20px_rgba(0,0,0,0.4)]">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-line/30">
        {p.image ? (
          <Image
            src={p.image}
            alt={`${shortTitle(p.title)} screenshot`}
            fill
            priority={priority}
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 95vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="font-display flex h-full items-center justify-center p-6 text-center text-3xl text-mute">
            {shortTitle(p.title)}
          </div>
        )}
      </div>
      <div className="space-y-2 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl leading-tight transition-colors group-hover:text-accent">{shortTitle(p.title)}</h3>
          <span className="label shrink-0">{p.category}</span>
        </div>
        {p.technologies.length > 0 && <p className="label normal-case tracking-normal">{p.technologies.join(" · ")}</p>}
      </div>
    </Link>
    </Tilt>
  );
}
