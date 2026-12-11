import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export const metadata = {
  title: "Page not found — Helgi Helgason",
};

export default function NotFound() {
  return (
    <>
      <Header />
      <main>
        <Container>
          <section className="flex min-h-[60svh] flex-col justify-between py-14 md:py-20">
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-secondary)]">
              Error 404
            </p>

            <div>
              <h1 className="text-[clamp(3.4rem,14vw,12rem)] font-medium uppercase leading-[0.86] tracking-[-0.06em] text-[var(--color-text)]">
                Not found<span className="text-accent">.</span>
              </h1>
              <Link
                href="/"
                className="group mt-10 inline-flex items-center gap-2 border-b border-[var(--color-text)] pb-[2px] text-[15px] leading-none text-[var(--color-text)] transition-colors duration-300 ease-out hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:text-accent focus-visible:outline-none"
              >
                <span>Back to home</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-300 ease-out group-hover:-translate-y-[2px] group-hover:translate-x-[3px]"
                >
                  ↗
                </span>
              </Link>
            </div>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
