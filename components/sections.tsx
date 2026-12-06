import Image from "next/image";
import Link from "next/link";
import { projects } from "@/lib/projects-data";
import {
  PHOTO, facts, services, experience, education, honors, interests, principles, process, toolbox, skills, faqs,
} from "@/lib/profile";
import { WorkBrowser } from "./work-browser";
import { ContactForm } from "./contact-form";
import { EMAIL, GITHUB, LINKEDIN } from "./site-footer";

// Every content block is defined once and reused by both the sub-pages and the one-page /hire brief.

export function Block({ id, title, children }: { id: string; title?: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-8">
      {title && <h2 className="font-display mb-6 text-4xl sm:text-5xl">{title}</h2>}
      {children}
    </section>
  );
}

export function Rows({ rows }: { rows: string[][] }) {
  return (
    <dl className="border-b border-line">
      {rows.map(([k, v]) => (
        <div key={k} className="grid gap-1 border-t border-line py-4 sm:grid-cols-[13rem_1fr] sm:gap-6">
          <dt className="label pt-1">{k}</dt>
          <dd className="max-w-2xl leading-relaxed">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

const Sub = ({ children }: { children: React.ReactNode }) => <h3 className="label mb-3 mt-10">{children}</h3>;

export function StoryBlock({ title = "About me", photo = false }: { title?: string; photo?: boolean }) {
  return (
    <Block id="about" title={title}>
      <div className={photo ? "grid gap-8 lg:grid-cols-[1fr_14rem]" : ""}>
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
          <p>
            I&apos;m Rahul Biswas, a full-stack engineer and game developer. I got into this by wondering how
            software and interactive worlds are built behind the screen, and that curiosity turned into production web
            apps, CRM systems and real-time game simulations.
          </p>
          <p>
            I&apos;ve worked as a contract game developer and as a full-stack intern at Deepchain Labs, across Next.js
            and React, NestJS, Laravel and Node.js, and Unreal Engine, OpenGL and C#.
          </p>
          <p>
            Whether it is a multi-tenant SaaS, complicated business logic or custom arcade graphics written from
            scratch, I aim for software that is fast, elegant and easy to maintain.
          </p>
        </div>
        {photo && (
          <figure>
            <Image src={PHOTO} alt="Rahul Biswas" width={1000} height={1000} sizes="224px" className="h-auto w-full max-w-56 border border-line" />
          </figure>
        )}
      </div>
      <div className="mt-10"><Rows rows={facts} /></div>
    </Block>
  );
}

export function InterestsBlock() {
  return (
    <Block id="interests" title="Interests">
      <Rows rows={interests} />
    </Block>
  );
}

export function ValuesBlock() {
  return (
    <Block id="values" title="What I value">
      <Rows rows={principles} />
    </Block>
  );
}

export function ExperienceBlock() {
  return (
    <Block id="experience" title="Experience">
      <ul className="border-b border-line">
        {experience.map((e) => (
          <li key={e.role + e.when} className="grid gap-2 border-t border-line py-6 sm:grid-cols-[13rem_1fr] sm:gap-6">
            <span className="label pt-1">{e.when}</span>
            <div className="max-w-2xl">
              <h3 className="text-xl">{e.role}</h3>
              <p className="label mt-1">{e.org}</p>
              <p className="mt-3 leading-relaxed">{e.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Block>
  );
}

export function EducationBlock() {
  return (
    <Block id="education" title="Education & honours">
      <ul className="border-b border-line">
        {education.map(([when, what, where, note]) => (
          <li key={what} className="grid gap-2 border-t border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
            <span className="label pt-1">{when}</span>
            <div className="max-w-2xl">
              <h3 className="text-lg">{what}</h3>
              <p className="label mt-1">{where}</p>
              <p className="mt-2">{note}</p>
            </div>
          </li>
        ))}
      </ul>
      <ul className="mt-6 space-y-1">
        {honors.map((h) => (
          <li key={h} className="flex gap-3"><span className="text-accent">★</span>{h}</li>
        ))}
      </ul>
    </Block>
  );
}

export function SkillsBlock() {
  return (
    <Block id="skills" title="Skills & tools">
      <Rows rows={skills} />
      <Sub>Daily toolbox</Sub>
      <Rows rows={toolbox} />
    </Block>
  );
}

export function ServicesBlock() {
  return (
    <Block id="services" title="Services">
      <Rows rows={services} />
    </Block>
  );
}

export function ProcessBlock() {
  return (
    <Block id="process" title="How I work">
      <ol className="border-b border-line">
        {process.map(([t, d], i) => (
          <li key={t} className="grid gap-1 border-t border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
            <span className="label pt-1">Step {i + 1}</span>
            <div className="max-w-2xl">
              <h3 className="text-lg">{t}</h3>
              <p className="mt-1 leading-relaxed">{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </Block>
  );
}

export function WorkBlock({ title = "Work" }: { title?: string }) {
  return (
    <Block id="work" title={`${title} (${projects.length})`}>
      <WorkBrowser items={projects} />
    </Block>
  );
}

export function ContactBlock({ form = true }: { form?: boolean }) {
  return (
    <Block id="contact" title="Contact">
      <div className="grid gap-10 lg:grid-cols-[16rem_1fr]">
        <div className="space-y-5">
          <div>
            <p className="label">Email</p>
            <a href={`mailto:${EMAIL}`} className="link break-all">{EMAIL}</a>
          </div>
          <div>
            <p className="label">Elsewhere</p>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="link">GitHub</a>
            {" · "}
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="link">LinkedIn</a>
            {" · "}
            <a href="/resume.pdf" className="link">Resume</a>
          </div>
        </div>
        {form && <ContactForm />}
      </div>
    </Block>
  );
}

export function PageHead({ title, note }: { title: string; note?: string }) {
  return (
    <header className="pb-10">
      <p className="label relative z-10 mb-6">
        <Link href="/" className="inline-block py-2 hover:text-accent transition-colors">← Index</Link>
      </p>
      <h1 className="font-display text-[clamp(3.5rem,12vw,10rem)] leading-[0.9]">{title}</h1>
      {note && <p className="mt-6 max-w-2xl text-xl leading-snug">{note}</p>}
    </header>
  );
}

export function FaqBlock() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
  return (
    <Block id="faq" title="Questions">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <Rows rows={faqs} />
    </Block>
  );
}
