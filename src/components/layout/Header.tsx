"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "./Container";

// About is intentionally left out until that page has content.
const navItems = [
  { href: "/#work", label: "Work" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const homeHref = pathname === "/" ? "#top" : "/";

  return (
    <header className="border-b border-[var(--color-border)]">
      <Container>
        <div className="flex h-[70px] items-center justify-between md:h-[86px]">
          <Link
            href={homeHref}
            aria-label="HH. Helgi Helgason, home"
            className="text-[0.95rem] font-medium uppercase tracking-[-0.04em] text-[var(--color-text)]"
          >
            HH<span className="text-accent">.</span>
          </Link>

          <nav aria-label="Primary">
            <ul className="flex items-center gap-6 font-mono text-[12px] uppercase tracking-[0.04em] text-[var(--color-text-secondary)] md:gap-10 md:text-[13px] lg:gap-12">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group relative inline-flex py-2 transition-colors duration-200 hover:text-[var(--color-text)] focus-visible:text-[var(--color-text)] focus-visible:outline-none"
                  >
                    <span>{item.label}</span>
                    <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100" />
                  </Link>
                </li>
              ))}
              <li aria-hidden="true" className="relative flex h-[10px] w-[10px] items-center justify-center">
                <span className="pulse-ring absolute inline-block h-full w-full rounded-full bg-accent" />
                <span className="relative block h-[10px] w-[10px] rounded-full bg-accent" />
              </li>
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
