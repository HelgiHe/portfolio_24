import { Container } from "../layout/Container";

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
                Helgason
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
            className="animate-fade-up mt-16 flex flex-col gap-3 border-t border-[var(--color-border)] pt-5 text-[14px] text-[var(--color-text)] md:mt-24 md:flex-row md:items-baseline md:justify-between"
            style={delay(0.16)}
          >
            <p>Reykjavík, Iceland. Product engineering and frontend.</p>
            <a
              href="#work"
              className="underline decoration-[var(--color-border)] underline-offset-4 transition-colors duration-300 hover:text-accent hover:decoration-accent focus-visible:text-accent focus-visible:outline-none"
            >
              Selected work
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
