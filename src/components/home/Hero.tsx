import { Container } from "../layout/Container";
import { LocalTime } from "./LocalTime";

const meta = [
  { label: "Based in", value: "Reykjavík, Iceland" },
  { label: "Focus", value: "Product engineering / Frontend" },
] as const;

/** Entrance motion is pure CSS so it runs before hydration and never hides the LCP heading. */
const delay = (seconds: number) => ({ "--delay": `${seconds}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section
      id="top"
      className="border-b border-[var(--color-border)]"
      aria-labelledby="hero-heading"
    >
      <Container>
        <div className="flex min-h-[calc(100svh-70px)] flex-col justify-between pb-8 pt-10 md:min-h-[calc(92svh-86px)] md:pb-10 md:pt-14 lg:pt-20">
          <div>
            <h1
              id="hero-heading"
              className="animate-rise text-[clamp(3.4rem,17.5vw,5.5rem)] font-medium uppercase leading-[0.86] tracking-[-0.06em] text-[var(--color-text)] md:text-[clamp(4.5rem,12vw,12rem)] md:leading-[0.84] md:tracking-[-0.065em]"
            >
              <span className="block">Helgi</span>
              <span className="block">
                Helgason<span className="text-accent">.</span>
              </span>
            </h1>

            <p
              className="animate-fade-up mt-8 max-w-[26ch] text-balance text-[clamp(1.4rem,2.2vw,2.2rem)] leading-[1.08] tracking-[-0.03em] text-[var(--color-text)] md:mt-12"
              style={delay(0.08)}
            >
              Product engineer turning APIs, CMS content and live data into clear interfaces.
            </p>
          </div>

          <div
            className="animate-fade-up mt-16 border-t border-[var(--color-border)] pt-5 font-mono text-[11px] uppercase leading-[1.5] tracking-[0.04em] md:mt-24 md:grid md:grid-cols-4 md:text-[12px]"
            style={delay(0.16)}
          >
            <dl className="grid grid-cols-2 gap-x-6 gap-y-6 md:col-span-3 md:grid-cols-3">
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
            </dl>

            <a
              href="#work"
              className="group mt-6 inline-flex items-center gap-2 text-[var(--color-text)] transition-colors duration-300 hover:text-accent focus-visible:text-accent focus-visible:outline-none md:mt-0 md:self-end md:justify-self-end"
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
        </div>
      </Container>
    </section>
  );
}
