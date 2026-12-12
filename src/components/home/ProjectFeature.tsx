"use client";

import Image from "next/image";
import Link from "next/link";
import { m, useReducedMotion } from "framer-motion";

type ProjectFeatureProps = {
  /** Internal page the image and primary link point to. */
  href: string;
  /** Label for the primary link, e.g. "Read case study". */
  ctaLabel?: string;
  /** Pill shown over the image on hover. */
  hoverLabel?: string;
  title: string;
  category: string;
  description: string;
  image: string;
  /** Optional external link shown beside the primary one. */
  website?: string;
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
  href,
  ctaLabel = "Read case study",
  hoverLabel = "View case study",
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
  const caseStudyHref = href;

  return (
    <article className="border-b border-[var(--color-border)] py-14 md:py-20 lg:py-24">
      <m.header
        className="flex flex-col gap-y-3 md:flex-row md:items-end md:justify-between md:gap-x-8"
        {...fadeUp(0.05, reduceMotion)}
      >
        <h2 className="text-[clamp(2.75rem,7vw,7rem)] font-medium leading-[0.9] tracking-[-0.06em] text-[var(--color-text)]">
          {title}
        </h2>
        <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[var(--color-text-secondary)] md:pb-2 md:text-[12px]">
          {category}
        </p>
      </m.header>

      <m.div
        className="mt-8 md:mt-12"
        initial={reduceMotion ? { opacity: 1 } : { opacity: 0.85, scale: 1.025, clipPath: "inset(8% 0 0 0)" }}
        whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, clipPath: "inset(0 0 0 0)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 0.85, ease }}
      >
        <Link
          href={caseStudyHref}
          tabIndex={-1}
          aria-hidden="true"
          className="group relative block overflow-hidden rounded-[2px]"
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
            {hoverLabel} <span>→</span>
          </span>
        </Link>
      </m.div>

      <m.div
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

          <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
            <Link
              href={caseStudyHref}
              className="group inline-flex items-center gap-2 border-b border-[var(--color-text)] pb-[2px] text-[13px] leading-none text-[var(--color-text)] transition-colors duration-300 ease-out hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none"
            >
              <span>
                {ctaLabel}
                <span className="sr-only">: {title}</span>
              </span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-[3px]"
              >
                →
              </span>
            </Link>

            {website ? (
              <a
                href={website}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 pb-[2px] text-[13px] leading-none text-[var(--color-text-secondary)] transition-colors duration-300 ease-out hover:text-accent focus-visible:text-accent focus-visible:outline-none"
              >
                <span>
                  Visit website<span className="sr-only"> for {title} (opens in a new tab)</span>
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[3px]"
                >
                  ↗
                </span>
              </a>
            ) : null}
          </div>
        </div>
      </m.div>
    </article>
  );
}
