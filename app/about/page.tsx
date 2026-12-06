import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description: "Background, experience, education and skills of Rahul Biswas, full-stack and game developer.",
  alternates: { canonical: "/about" },
};

const experience = [
  ["Jan 2026 – May 2026", "Full Stack Developer Intern", "Deepchain Labs", "Frontend on a Web3 app with Next.js and Tailwind CSS. Full-stack work on a project management platform: components, REST APIs and database features with NestJS, PostgreSQL and MongoDB."],
  ["Apr 2024 – Apr 2025", "Game Developer (Contract)", "Deepchain Labs", "Gameplay features and interactive prototypes in Unreal Engine, with core systems in C#. Focused on performance and high-fidelity graphics."],
  ["2022 – Present", "BSc in Computer Science & Engineering", "American International University-Bangladesh", "Software engineering, network security, AI and databases. 1st Runner-Up in App Showcasing at AIUB CS Fest 2024."],
];

const skills = [
  ["Languages", "JavaScript, TypeScript, Python, PHP, Kotlin, C++, C#, Java"],
  ["Frontend & mobile", "React, Next.js, Tailwind CSS, React Native, Android (Kotlin)"],
  ["Backend & data", "NestJS, Node.js, Laravel, PostgreSQL, MySQL, TypeORM, Prisma"],
  ["Games & tools", "Unreal Engine 5, Blueprints, Unity (C#), OpenGL, Git & GitHub"],
];

export default function AboutPage() {
  return (
    <div className="wrap pt-10 sm:pt-16">
      <h1 className="font-display text-[clamp(3.5rem,12vw,10rem)] leading-[0.9]">About</h1>

      <section className="mt-14 grid gap-10 border-t border-line pt-8 md:grid-cols-[14rem_1fr]">
        <Image
          src="/profile.webp"
          alt="Portrait of Rahul Biswas"
          width={448}
          height={560}
          priority
          sizes="224px"
          className="h-auto w-56 border border-line grayscale"
        />
        <div className="max-w-2xl space-y-5 text-xl leading-relaxed">
          <p>I&apos;m Rahul Biswas, a full-stack and game developer driven by curiosity and clean design.</p>
          <p>
            I got into this wondering how software and interactive worlds are built behind the screen. Since then
            I have shipped production web apps, a CRM system and real-time game simulations, working across Next.js
            and React, NestJS, Laravel and Node.js, and Unreal Engine, OpenGL and C#.
          </p>
        </div>
      </section>

      <section className="mt-24">
        <h2 className="font-display mb-6 text-4xl sm:text-5xl">Experience & education</h2>
        <ul className="border-b border-line">
          {experience.map(([when, role, where, text]) => (
            <li key={role} className="grid gap-2 border-t border-line py-6 md:grid-cols-[14rem_1fr]">
              <span className="label">{when}</span>
              <div className="max-w-2xl">
                <h3 className="text-xl">{role}</h3>
                <p className="label mt-1">{where}</p>
                <p className="mt-3 leading-relaxed">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-24">
        <h2 className="font-display mb-6 text-4xl sm:text-5xl">Skills</h2>
        <dl className="border-b border-line">
          {skills.map(([k, v]) => (
            <div key={k} className="grid gap-2 border-t border-line py-5 md:grid-cols-[14rem_1fr]">
              <dt className="label">{k}</dt>
              <dd className="max-w-2xl">{v}</dd>
            </div>
          ))}
        </dl>
        <a href="/resume.pdf" className="link mt-8 inline-block">Download resume (PDF) ↓</a>
      </section>
    </div>
  );
}
