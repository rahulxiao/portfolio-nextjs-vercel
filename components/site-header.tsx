import Link from "next/link";
import { ThemeToggle } from "./theme-toggle";

const nav = [
  { href: "/projects", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  return (
    <header className="wrap flex items-center justify-between py-6">
      <Link href="/" className="font-display text-2xl leading-none hover:text-accent transition-colors">
        Rahul Biswas
      </Link>
      <nav className="flex items-center gap-4 sm:gap-8">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="label hidden hover:text-accent transition-colors sm:block">
            {n.label}
          </Link>
        ))}
        <Link href="/hire" className="label border border-accent px-2 py-1 text-accent transition-colors hover:bg-accent hover:text-paper">
          Hire me
        </Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
