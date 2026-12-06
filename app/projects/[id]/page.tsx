import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects-data";
import { shortTitle } from "@/lib/utils";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () => projects.map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  const title = shortTitle(p.title);
  const first = p.description.split(/(?<=\.)\s+/)[0];
  const description = first.length > 160 ? `${first.slice(0, 157).replace(/\s+\S*$/, "")}…` : first;
  return {
    title,
    description,
    alternates: { canonical: `/projects/${p.id}` },
    openGraph: { type: "article", title: `${title} | Rahul Biswas`, description, url: `/projects/${p.id}`, images: p.image ? [p.image] : undefined },
  };
}

const Btn = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="label border border-ink px-4 py-2 text-ink transition-colors hover:border-accent hover:bg-accent hover:text-paper"
  >
    {children}
  </a>
);

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const i = projects.findIndex((x) => x.id === id);
  if (i < 0) notFound();
  const project = projects[i];
  const prev = projects[i - 1];
  const next = projects[i + 1];

  const images = project.images?.length ? project.images : project.image ? [project.image] : [];
  const sentences = project.description.split(/(?<=\.)\s+/);
  const overview = sentences.length > 2 ? sentences[0] : project.description;
  const highlights = sentences.length > 2 ? sentences.slice(1) : [];
  const name = shortTitle(project.title);

  return (
    <article className="wrap pt-8 sm:pt-14">
      <p className="label mb-4 flex justify-between">
        <Link href="/projects" className="hover:text-accent transition-colors">← All work</Link>
        <span>{String(i + 1).padStart(2, "0")} / {projects.length}</span>
      </p>
      <h1 className="font-display text-[clamp(3rem,9vw,8rem)] leading-[0.9]">{name}</h1>

      {images[0] && (
        <Image
          src={images[0]}
          alt={`${name} screenshot`}
          width={1400}
          height={875}
          priority
          sizes="(min-width: 1280px) 1200px, 100vw"
          className="mt-10 h-auto w-full border border-line"
        />
      )}

      <div className="mt-12 grid gap-10 md:grid-cols-[16rem_1fr] md:gap-16">
        <dl className="space-y-6">
          <div>
            <dt className="label">Type</dt>
            <dd className="mt-1">{project.category}</dd>
          </div>
          {project.technologies.length > 0 && (
            <div>
              <dt className="label">Stack</dt>
              <dd className="mt-2 flex flex-wrap gap-2">
                {project.technologies.map((t) => (
                  <span key={t} className="label border border-line px-2 py-1 normal-case tracking-normal">{t}</span>
                ))}
              </dd>
            </div>
          )}
          <div>
            <dt className="label">Links</dt>
            <dd className="mt-2 flex flex-wrap gap-2">
              {project.link && <Btn href={project.link}>Live site ↗</Btn>}
              {project.github && <Btn href={project.github}>Source code ↗</Btn>}
              {!project.link && !project.github && <span className="text-mute">No public link</span>}
            </dd>
          </div>
        </dl>

        <div className="max-w-2xl">
          <h2 className="label mb-3">Overview</h2>
          <p className="text-xl leading-relaxed">{overview}</p>
          {highlights.length > 0 && (
            <>
              <h2 className="label mb-3 mt-10">Highlights</h2>
              <ul className="space-y-3 border-t border-line">
                {highlights.map((h) => (
                  <li key={h} className="flex gap-3 border-b border-line py-3 leading-relaxed">
                    <span aria-hidden className="text-accent">→</span>
                    {h}
                  </li>
                ))}
              </ul>
            </>
          )}
        </div>
      </div>

      {images.length > 1 && (
        <section className="mt-16">
          <h2 className="label mb-4">Screenshots ({images.length})</h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {images.slice(1).map((src, n) => (
              <Image
                key={src}
                src={src}
                alt={`${name} screenshot ${n + 2}`}
                width={1400}
                height={875}
                sizes="(min-width: 1024px) 600px, 100vw"
                className="h-auto w-full border border-line"
              />
            ))}
          </div>
        </section>
      )}

      <nav aria-label="More projects" className="mt-20 grid border-y border-line sm:grid-cols-2">
        {prev ? (
          <Link href={`/projects/${prev.id}`} className="group border-b border-line p-5 sm:border-b-0 sm:border-r">
            <span className="label">← Previous</span>
            <span className="font-display mt-1 block text-3xl transition-colors group-hover:text-accent">{shortTitle(prev.title)}</span>
          </Link>
        ) : <span />}
        {next && (
          <Link href={`/projects/${next.id}`} className="group p-5 sm:text-right">
            <span className="label">Next →</span>
            <span className="font-display mt-1 block text-3xl transition-colors group-hover:text-accent">{shortTitle(next.title)}</span>
          </Link>
        )}
      </nav>
    </article>
  );
}
