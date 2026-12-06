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
      <nav className="flex items-center gap-5 sm:gap-8">
        {nav.map((n) => (
          <Link key={n.href} href={n.href} className="label hover:text-accent transition-colors">
            {n.label}
          </Link>
        ))}
        <ThemeToggle />
      </nav>
    </header>
  );
}
