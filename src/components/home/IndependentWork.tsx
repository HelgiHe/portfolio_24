import { Container } from "../layout/Container";
import { ProjectFeature } from "./ProjectFeature";

export function IndependentWork() {
  return (
    <section aria-labelledby="independent-heading" className="pt-8 md:pt-10 lg:pt-14">
      <Container>
        <div className="pt-6 md:pt-8 lg:pt-10">
          <p
            id="independent-heading"
            className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-secondary)]"
          >
            Independent Work
          </p>
        </div>

        <div className="mt-2 md:mt-4">
          <ProjectFeature
            href="/daylight"
            title="Daylight"
            category="Independent product · Web"
            description="A small product built end to end: how long is the day, and how fast is it changing? Sun times are calculated locally from the NOAA equations, so there is no API, no key and nothing to go down. Polar day and night are explicit states, and every view is a shareable URL."
            image="/daylight.webp"
            imageAlt="Daylight showing 4 h 07 min of daylight in Reykjavík at the winter solstice, with sunrise and sunset times and a chart of day length through the year."
            imagePosition="object-top"
            tags={["TypeScript", "Next.js", "SVG", "Node test runner"]}
            ctaLabel="Open Daylight"
            hoverLabel="Open Daylight"
          />
        </div>
      </Container>
    </section>
  );
}
