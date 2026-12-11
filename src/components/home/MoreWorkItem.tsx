"use client";

import { m, useReducedMotion } from "framer-motion";

type MoreWorkItemProps = {
  title: string;
  category: string;
  description: string;
  website: string;
};

const ease: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MoreWorkItem({
  title,
  category,
  description,
  website,
}: MoreWorkItemProps) {
  const reduceMotion = useReducedMotion() ?? false;

  return (
    <article>
      <a
        href={website}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative block border-b border-[var(--color-border)] py-7 focus-visible:outline-none md:py-9"
      >
        {/* Accent hairline that sweeps in on hover / focus */}
        <span
          aria-hidden="true"
          className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />

        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-4 md:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)_auto] md:items-start lg:grid-cols-[minmax(0,1.1fr)_minmax(340px,0.9fr)_auto]">
          <m.div
            className="min-w-0"
            whileHover={reduceMotion ? undefined : { x: 4 }}
            whileFocus={reduceMotion ? undefined : { x: 4 }}
            transition={{ duration: 0.3, ease }}
          >
            <h2 className="text-[clamp(2rem,3.4vw,3.5rem)] font-medium leading-[0.94] tracking-[-0.05em] text-[var(--color-text)]">
              {title}
            </h2>
          </m.div>

          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center justify-self-end rounded-full border border-[var(--color-border)] text-[15px] leading-none text-[var(--color-text)] transition-colors duration-300 ease-out group-hover:border-accent group-hover:bg-accent group-hover:text-[var(--color-paper)] group-focus-visible:border-accent group-focus-visible:bg-accent group-focus-visible:text-[var(--color-paper)] md:col-start-3 md:row-start-1"
          >
            ↗
          </span>
          <span className="sr-only">(opens in a new tab)</span>

          <div className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[var(--color-text-secondary)] md:text-[12px]">
              {category}
            </p>
            <p className="mt-3 max-w-[35ch] text-[14px] leading-[1.55] text-[var(--color-text-muted)] md:text-[15px]">
              {description}
            </p>
          </div>
        </div>
      </a>
    </article>
  );
}
