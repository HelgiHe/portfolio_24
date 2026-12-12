import type { Metadata } from "next";
import { Daylight } from "@/components/daylight/Daylight";
import { Container } from "@/components/layout/Container";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";

export const metadata: Metadata = {
  title: "Daylight",
  description:
    "How long is the day, and how fast is it changing? A small independent product that calculates sunrise, sunset and day length locally, with no API.",
};

export default function DaylightPage() {
  return (
    <>
      <Header />
      <main>
        <section className="border-b border-[var(--color-border)] pb-20 pt-12 md:pb-28 md:pt-20">
          <Container>
            <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-secondary)]">
              Independent work
            </p>
            <h1 className="mt-6 text-[clamp(3.4rem,13vw,10rem)] font-medium leading-[0.86] tracking-[-0.065em] text-[var(--color-text)]">
              Daylight<span className="text-accent">.</span>
            </h1>
            <p className="mt-8 max-w-[34rem] text-[clamp(1.2rem,2vw,1.6rem)] leading-[1.25] tracking-[-0.02em] text-[var(--color-text)]">
              How long is the day, and how fast is it changing? Built for Iceland, where the answer swings from four hours
              to twenty-one.
            </p>
            <div className="mt-14 md:mt-20">
              <Daylight />
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
