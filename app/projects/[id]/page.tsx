import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/projects-data";
import { shortTitle } from "@/components/work-list";

type Props = { params: Promise<{ id: string }> };

export const generateStaticParams = () => projects.map((p) => ({ id: p.id }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = projects.find((x) => x.id === id);
  if (!p) return {};
  return { title: shortTitle(p.title), description: p.description, alternates: { canonical: `/projects/${p.id}` } };
}

export default async function ProjectPage({ params }: Props) {
  const { id } = await params;
  const project = projects.find((x) => x.id === id);
  if (!project) notFound();
  const images = project.images ?? (project.image ? [project.image] : []);
  const links = [
    project.link && { href: project.link, label: "Live site" },
    project.github && { href: project.github, label: "Source code" },
  ].filter(Boolean) as { href: string; label: string }[];

  return (
    <article className="wrap pt-10 sm:pt-16">
      <Link href="/projects" className="label link">← All work</Link>
      <h1 className="font-display mt-6 text-[clamp(3rem,10vw,9rem)] leading-[0.9]">{shortTitle(project.title)}</h1>

      <div className="mt-12 grid gap-10 border-t border-line pt-6 md:grid-cols-[14rem_1fr]">
        <dl className="space-y-5">
          <div>
            <dt className="label">Type</dt>
            <dd className="mt-1">{project.category}</dd>
          </div>
          {project.technologies.length > 0 && (
            <div>
              <dt className="label">Stack</dt>
              <dd className="mt-1">{project.technologies.join(", ")}</dd>
            </div>
          )}
          {links.map((l) => (
            <div key={l.href}>
              <dt className="label">Link</dt>
              <dd className="mt-1">
                <a href={l.href} target="_blank" rel="noopener noreferrer" className="link">{l.label} ↗</a>
              </dd>
            </div>
          ))}
        </dl>
        <p className="max-w-2xl text-xl leading-relaxed">{project.description}</p>
      </div>

      {images.length > 0 && (
        <div className="mt-16 space-y-6">
          {images.map((src, i) => (
            <Image
              key={src}
              src={src}
              alt={`${shortTitle(project.title)} screenshot ${i + 1}`}
              width={1400}
              height={875}
              sizes="(min-width: 1280px) 1200px, 100vw"
              priority={i === 0}
              className="h-auto w-full border border-line"
            />
          ))}
        </div>
      )}
    </article>
  );
}
