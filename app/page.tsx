import Link from "next/link";
import { projects } from "@/lib/projects-data";
import { WorkList } from "@/components/work-list";
import { EMAIL } from "@/components/site-footer";

const featured = ["12", "8", "6", "5", "11", "7"].map((id) => projects.find((p) => p.id === id)!);

const facts = [
  ["Based in", "Bangladesh"],
  ["Web", "Next.js, NestJS, Laravel"],
  ["Games", "Unreal Engine, OpenGL"],
  ["Studying", "BSc CSE, AIUB"],
];

export default function Home() {
  return (
    <>
      <section className="wrap pt-10 sm:pt-20">
        <p className="label mb-6 flex items-center gap-2">
          <span className="inline-block h-2 w-2 rounded-full bg-accent" /> Open to freelance and collaborations
        </p>
        <h1 className="font-display text-[clamp(4.5rem,17vw,16rem)] leading-[0.85] tracking-tight">
          Rahul
          <br />
          <span className="italic">Biswas</span>
        </h1>
        <p className="mt-10 max-w-2xl text-xl sm:text-2xl leading-snug">
          Full-stack and game developer. I build web apps, mobile apps and small games, and I care about getting
          them fast and finished.
        </p>
        <dl className="mt-14 grid grid-cols-2 gap-y-6 border-t border-line pt-5 md:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt className="label">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="wrap mt-28">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="font-display text-4xl sm:text-6xl">Selected work</h2>
          <Link href="/projects" className="label link">All {projects.length} projects →</Link>
        </div>
        <WorkList items={featured} />
      </section>

      <section className="wrap mt-28 grid gap-8 md:grid-cols-[14rem_1fr]">
        <h2 className="label">About</h2>
        <div className="max-w-2xl text-lg leading-relaxed">
          <p>
            I started out curious about how software and game worlds are built behind the screen. Since then I have
            shipped CRMs, booking and e-commerce platforms, mobile apps and a few games, as a contract game developer
            and a full-stack intern at Deepchain Labs.
          </p>
          <Link href="/about" className="link mt-4 inline-block">More about me →</Link>
        </div>
      </section>

      <section className="wrap mt-28">
        <h2 className="label mb-4">Contact</h2>
        <a
          href={`mailto:${EMAIL}`}
          className="font-display block break-words text-[clamp(2rem,7vw,6rem)] leading-none transition-colors hover:text-accent hover:italic"
        >
          {EMAIL}
        </a>
        <Link href="/contact" className="link mt-6 inline-block">or send a message →</Link>
      </section>
    </>
  );
}
