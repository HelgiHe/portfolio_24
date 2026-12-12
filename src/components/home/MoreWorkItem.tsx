import Link from "next/link";

type MoreWorkItemProps = {
  slug: string;
  title: string;
  category: string;
  description: string;
  website: string;
};

/**
 * The whole row opens the case study (stretched link on the title). The circular arrow is a
 * separate, raised link to the live site, so links are never nested.
 */
export function MoreWorkItem({
  slug,
  title,
  category,
  description,
  website,
}: MoreWorkItemProps) {
  return (
    <article className="group relative border-b border-[var(--color-border)] py-7 md:py-9">
      {/* Accent hairline that sweeps in on hover / focus */}
      <span
        aria-hidden="true"
        className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-within:scale-x-100"
      />

      <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-4 md:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.9fr)_auto] md:items-start lg:grid-cols-[minmax(0,1.1fr)_minmax(340px,0.9fr)_auto]">
        <div className="min-w-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1">
          <h2 className="text-[clamp(2rem,3.4vw,3.5rem)] font-medium leading-[0.94] tracking-[-0.05em] text-[var(--color-text)]">
            <Link
              href={`/work/${slug}`}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {title}
              <span className="sr-only">, case study</span>
            </Link>
          </h2>
        </div>

        <a
          href={website}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Visit ${title} website (opens in a new tab)`}
          className="relative z-10 flex h-8 w-8 items-center justify-center justify-self-end rounded-full border border-[var(--color-border)] text-[15px] leading-none text-[var(--color-text)] transition-colors duration-300 ease-out hover:border-accent hover:bg-accent hover:text-[var(--color-paper)] focus-visible:border-accent focus-visible:bg-accent focus-visible:text-[var(--color-paper)] focus-visible:outline-none md:col-start-3 md:row-start-1"
        >
          <span aria-hidden="true">↗</span>
        </a>

        <div className="col-span-2 md:col-span-1 md:col-start-2 md:row-start-1">
          <p className="font-mono text-[11px] uppercase tracking-[0.04em] text-[var(--color-text-secondary)] md:text-[12px]">
            {category}
          </p>
          <p className="mt-3 max-w-[35ch] text-[14px] leading-[1.55] text-[var(--color-text-muted)] md:text-[15px]">
            {description}
          </p>
        </div>
      </div>
    </article>
  );
}
