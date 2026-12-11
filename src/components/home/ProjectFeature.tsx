"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

type ProjectFeatureProps = {
  index: number;
  title: string;
  category: string;
  description: string;
  image: string;
  website: string;
  imageAlt?: string;
  tags?: readonly string[];
  imagePosition?: string;
  priority?: boolean;
};

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

function fadeUp(delay = 0, reduceMotion = false) {
  if (reduceMotion) {
    return {
      initial: { opacity: 1, y: 0 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true, amount: 0.3 },
      transition: { duration: 0 },
    };
  }

  return {
    initial: { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: {
      duration: 0.7,
      delay,
      ease,
    },
  };
}

export function ProjectFeature({
  index,
  title,
  category,
  description,
  image,
  website,
  imageAlt,
  tags,
  imagePosition = "object-center",
  priority = false,
}: ProjectFeatureProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <article className="border-b border-[var(--color-border)] py-14 md:py-20 lg:py-24">
      <motion.header
        className="flex flex-col gap-y-3 md:flex-row md:items-end md:justify-between md:gap-x-8"
        {...fadeUp(0.05, reduceMotion)}
      >
        <div className="flex items-start gap-4 md:gap-6">
          <span
            aria-hidden="true"
            className="mt-[0.7em] font-mono text-[11px] tracking-[0.06em] text-accent md:mt-[1.1em] md:text-[12px]"
          >
            {String(index).padStart(2, "0")}
          </span>
          <h2 className="text-[clamp(2.75rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.06em] text-[var(--color-text)]">
            {title}
          </h2>
        </div>
        <p className="pl-[calc(11px+1rem)] font-mono text-[11px] uppercase tracking-[0.04em] text-[var(--color-text-secondary)] md:pb-2 md:pl-0 md:text-[12px]">
          {category}
        </p>
      </motion.header>

      <motion.div
        className="mt-8 md:mt-12"
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0.85, scale: 1.025, clipPath: "inset(8% 0 0 0)" }}
        whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, clipPath: "inset(0 0 0 0)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.85, ease }}
      >
        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative block overflow-hidden rounded-[2px] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-[var(--color-bg)]"
          aria-label={`Visit ${title} website`}
        >
          <div
            className="relative aspect-[16/9] w-full overflow-hidden rounded-[2px] border border-[rgba(17,17,17,0.05)] bg-[var(--color-bg-elevated)]"
            style={{ boxShadow: "0 18px 50px rgba(17, 17, 17, 0.08)" }}
          >
            <Image
              src={image}
              alt={imageAlt ?? `${title} project preview`}
              fill
              sizes="(min-width: 1600px) 1470px, 92vw"
              className={`object-cover transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] ${imagePosition}`}
              priority={priority}
            />
          </div>

          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-4 inline-flex translate-y-2 items-center gap-2 bg-accent px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-paper)] opacity-0 transition-all duration-300 ease-out group-hover:translate-y-0 group-hover:opacity-100 md:bottom-6 md:right-6"
          >
            Visit site <span>↗</span>
          </span>
        </a>
      </motion.div>

      <motion.div
        className="mt-8 grid grid-cols-1 gap-y-6 md:mt-10 lg:grid-cols-12 lg:gap-x-12"
        {...fadeUp(0.1, reduceMotion)}
      >
        <p className="max-w-[40rem] text-[15px] leading-[1.6] text-[var(--color-text-secondary)] md:text-[17px] lg:col-span-6 lg:col-start-1">
          {description}
        </p>

        <div className="flex flex-col gap-y-6 lg:col-span-4 lg:col-start-9 lg:items-start">
          {tags?.length ? (
            <ul className="flex flex-wrap gap-2" aria-label="Technologies">
              {tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-[var(--color-border)] px-3 py-1 font-mono text-[11px] tracking-[0.02em] text-[var(--color-text-secondary)]"
                >
                  {tag}
                </li>
              ))}
            </ul>
          ) : null}

          <a
            href={website}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 border-b border-[var(--color-text)] pb-[2px] text-[13px] leading-none text-[var(--color-text)] transition-colors duration-300 ease-out hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none"
          >
            <span>Visit website</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[3px]"
            >
              ↗
            </span>
          </a>
        </div>
      </motion.div>
    </article>
  );
}
