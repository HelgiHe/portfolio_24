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
            className="text-[0.95rem] font-medium tracking-[-0.04em] text-[var(--color-text)]"
          >
            HH
          </Link>

          <nav aria-label="Primary">
            <ul className="flex items-center gap-6 text-[13px] text-[var(--color-text-secondary)] md:gap-10 md:text-[13px] lg:gap-12">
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
            </ul>
          </nav>
        </div>
      </Container>
    </header>
  );
}
