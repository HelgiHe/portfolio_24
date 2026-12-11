"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "./Container";

const CONTACT_EMAIL = "helgihel@gmail.com";
const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function fadeUp(delay = 0, reduceMotion = false, y = 14) {
  if (reduceMotion) {
    return {
      initial: { opacity: 1, y: 0 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.25 },
      transition: { duration: 0 },
    };
  }

  return {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.25 },
    transition: {
      duration: 0.68,
      delay,
      ease,
    },
  };
}

export function Footer() {
  const reduceMotion = useReducedMotion() ?? false;
  const currentYear = new Date().getFullYear();

  return (
    <footer
      id="contact"
      className="bg-[var(--color-ink)] text-[var(--color-paper)]"
    >
      <Container>
        <div className="pb-16 pt-20 md:pb-20 md:pt-28 lg:pt-36">
          <motion.p
            className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-ink-muted)]"
            {...fadeUp(0, reduceMotion, 12)}
          >
            Get in touch
          </motion.p>

          <motion.a
            href={`mailto:${CONTACT_EMAIL}`}
            className="group mt-6 flex items-start justify-between gap-4 break-words text-[clamp(1.9rem,7.2vw,7.5rem)] font-medium leading-[0.95] tracking-[-0.055em] transition-colors duration-300 ease-out hover:text-accent focus-visible:text-accent focus-visible:outline-none md:mt-8"
            {...fadeUp(0.08, reduceMotion, 16)}
          >
            <span className="min-w-0 [overflow-wrap:anywhere]">{CONTACT_EMAIL}</span>
            <span
              aria-hidden="true"
              className="inline-block shrink-0 text-[0.7em] leading-[1.1] transition-transform duration-300 ease-out group-hover:-translate-y-[4px] group-hover:translate-x-[4px]"
            >
              ↗
            </span>
          </motion.a>
        </div>

        <div className="flex flex-col gap-4 border-t border-[rgba(242,240,235,0.16)] py-6 font-mono text-[11px] uppercase leading-[1.5] tracking-[0.04em] text-[var(--color-ink-muted)] md:flex-row md:items-center md:justify-between md:py-7 md:text-[12px]">
          <p>
            Reykjavík, Iceland <span className="mx-2 text-accent">/</span> © {currentYear}
          </p>
          <a
            href="#top"
            className="group inline-flex items-center gap-1 self-start transition-colors duration-300 ease-out hover:text-[var(--color-paper)] focus-visible:text-[var(--color-paper)] focus-visible:outline-none"
          >
            <span>Back to top</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-[2px]"
            >
              ↑
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
