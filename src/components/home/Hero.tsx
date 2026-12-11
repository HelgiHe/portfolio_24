"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Container } from "../layout/Container";
import { LocalTime } from "./LocalTime";

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function fadeUp(delay = 0, reduceMotion = false) {
  if (reduceMotion) {
    return {
      initial: { opacity: 1, y: 0 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: 0.68,
      delay,
      ease,
    },
  };
}

const meta = [
  { label: "Based in", value: "Reykjavík, Iceland" },
  { label: "Focus", value: "Product engineering / Frontend" },
] as const;

export function Hero() {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <section
      id="top"
      className="border-b border-[var(--color-border)]"
      aria-labelledby="hero-heading"
    >
      <Container>
        <div className="flex min-h-[calc(100svh-70px)] flex-col justify-between pb-8 pt-10 md:min-h-[calc(92svh-86px)] md:pb-10 md:pt-14 lg:pt-20">
          <div>
            <motion.h1
              id="hero-heading"
              className="text-[clamp(3.4rem,17.5vw,5.5rem)] font-medium uppercase leading-[0.86] tracking-[-0.06em] text-[var(--color-text)] md:text-[clamp(4.5rem,12vw,12rem)] md:leading-[0.84] md:tracking-[-0.065em]"
              {...fadeUp(0, reduceMotion)}
            >
              <span className="block">Helgi</span>
              <span className="block">
                Helgason<span className="text-accent">.</span>
              </span>
            </motion.h1>

            <motion.p
              className="mt-8 max-w-[26ch] text-[clamp(1.4rem,2.2vw,2.2rem)] leading-[1.08] tracking-[-0.03em] text-[var(--color-text)] md:mt-12"
              {...fadeUp(0.08, reduceMotion)}
            >
              Product engineer turning APIs, CMS content and live data into clear interfaces.
            </motion.p>
          </div>

          <motion.dl
            className="mt-16 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[var(--color-border)] pt-5 font-mono text-[11px] uppercase leading-[1.5] tracking-[0.04em] md:mt-24 md:grid-cols-4 md:text-[12px]"
            {...fadeUp(0.16, reduceMotion)}
          >
            {meta.map((item) => (
              <div key={item.label}>
                <dt className="text-[var(--color-text-muted)]">{item.label}</dt>
                <dd className="mt-1 text-[var(--color-text)]">{item.value}</dd>
              </div>
            ))}
            <div>
              <dt className="text-[var(--color-text-muted)]">Local time</dt>
              <dd className="mt-1 text-[var(--color-text)]">
                <LocalTime /> GMT
              </dd>
            </div>
            <div className="flex items-end justify-start md:justify-end">
              <a
                href="#work"
                className="group inline-flex items-center gap-2 text-[var(--color-text)] transition-colors duration-300 hover:text-accent focus-visible:text-accent focus-visible:outline-none"
              >
                <span>Scroll</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 ease-out group-hover:translate-y-[3px]"
                >
                  ↓
                </span>
              </a>
            </div>
          </motion.dl>
        </div>
      </Container>
    </section>
  );
}
