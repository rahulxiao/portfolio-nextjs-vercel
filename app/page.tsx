import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects-data";
import { PHOTO, experience, honors, services, skills } from "@/lib/profile";
import { roman, shortTitle } from "@/lib/utils";
import { LocalTime } from "@/components/local-time";
import { EMAIL } from "@/components/site-footer";
import { ModelViewer } from "@/components/model-viewer";
export const metadata = { alternates: { canonical: "/" } };

const byId = (ids: string[]) => ids.map((id) => shortTitle(projects.find((p) => p.id === id)!.title));

// The home page is a table of contents; each entry briefly says what is behind it.
const toc = [
  {
    label: "About",
    href: "/about",
    text: "Full-stack and game developer from Bangladesh, studying computer science at AIUB. I like finding out how software and game worlds are built, and I aim for code that is fast, elegant and easy to maintain.",
    meta: ["Dhaka / Khulna", "Remote worldwide", "Open to full-time, contract and freelance work"],
  },
  {
    label: "Work",
    href: "/projects",
    text: `${projects.length} projects: a CRM suite, SaaS and e-commerce platforms, a calendar with AI features, mobile apps and games. Each one has screenshots, the stack and links.`,
    meta: byId(["12", "8", "6", "5", "11"]),
  },
  {
    label: "Experience",
    href: "/experiences",
    text: "Two roles at Deepchain Labs, one building games and one building web products, plus a BSc in CSE at AIUB.",
    meta: [...experience.map((e) => `${e.role}, ${e.when}`), honors[0]],
  },
  {
    label: "Skills",
    href: "/skills",
    text: "TypeScript and PHP on the web, C++ and C# for games, with React, Next.js, NestJS, Laravel and Unreal Engine 5 as the main tools.",
    meta: skills.map(([k]) => k),
  },
  {
    label: "Services",
    href: "/services",
    text: "What I can build for you and how a project runs, from the first conversation to launch and support after it.",
    meta: services.map(([k]) => k),
  },
  {
    label: "Contact",
    href: "/contact",
    text: "Email is fastest. You can also send a message from the form, or grab my resume.",
    meta: [EMAIL],
  },
];

export default function Home() {
  return (
    <div className="wrap grid gap-12 pt-8 sm:pt-14 md:grid-cols-[1fr_26rem]">
      <div>
        <p className="label mb-6 flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="inline-block h-2 w-2 rounded-full bg-accent" />
          Available for work <span aria-hidden>·</span> <LocalTime />
        </p>
        <h1 className="font-display text-[clamp(4rem,11vw,9.5rem)] leading-[0.88] tracking-tight">
          Rahul <span className="italic">Biswas</span>
        </h1>
        <p className="mt-6 text-xl sm:text-2xl">Full-stack &amp; game developer</p>

        <nav aria-label="Index" className="mt-14">
          <ol>
            {toc.map((s, i) => (
              <li key={s.href} className="border-t border-line">
                <Link href={s.href} className="group block py-5">
                  <span className="flex items-baseline gap-3">
                    <span className="font-display text-3xl leading-none transition-colors group-hover:text-accent group-hover:italic sm:text-4xl">
                      {s.label}
                    </span>
                    <span aria-hidden className="mb-1 flex-1 self-end border-b border-dotted border-mute/60" />
                    <span className="label shrink-0 group-hover:text-accent">{roman(i + 1)}</span>
                  </span>
                  <span className="mt-3 block max-w-2xl leading-relaxed">{s.text}</span>
                  <span className="label mt-3 block normal-case tracking-normal">{s.meta.join("  ·  ")}</span>
                </Link>
              </li>
            ))}
          </ol>

          <Link
            href="/hire"
            className="group mt-6 flex items-center justify-between gap-4 border border-accent p-5 transition-colors hover:bg-accent hover:text-paper"
          >
            <span>
              <span className="label block group-hover:text-paper">Hiring me or have a project?</span>
              <span className="font-display text-3xl sm:text-4xl">Read the one-page brief</span>
              <span className="mt-1 block text-sm">Experience, projects, skills, services and contact on a single page.</span>
            </span>
            <span aria-hidden className="font-display text-4xl">→</span>
          </Link>
        </nav>
      </div>

      <figure className="max-w-sm md:self-start md:pt-10">
        <Image
          src={PHOTO}
          alt="Rahul Biswas smiling at the camera"
          width={1000}
          height={1000}
          priority
          sizes="288px"
          className="h-auto w-72 max-w-full border border-line"
        />
        <figcaption className="label mt-2">Fig. 1 — Rahul Biswas</figcaption>
        <div className="mt-8">
          <ModelViewer src="/models/mushroom-potion.fbx" texture="/models/Mushroom.png" label="Mushroom potion (3D model)" />
        </div>
      </figure>
    </div>
  );
}
