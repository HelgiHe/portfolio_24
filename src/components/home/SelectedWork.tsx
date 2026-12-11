import { Container } from "@/components/layout/Container";
import { getProject } from "@/data/projects";
import { ProjectFeature } from "./ProjectFeature";

const featuredProjects = [
  {

    slug: "harpa",
    website: "https://www.harpa.is",
    title: "Harpa",
    category: "Cultural platform · Web",
    description:
      "Frontend development for Harpa, one of Reykjavík’s most iconic cultural landmarks. Built a fast, highly interactive digital experience alongside a custom Gatsby integration with the Tix API, automating event data and simplifying content management.",
    image: "/harpa_new.png",
    imageAlt:
      "Harpa cultural platform homepage shown on a laptop in a wide editorial crop.",
    priority: true,
  },
  {

    slug: "epli",
    website: "https://www.epli.is",
    title: "Epli",
    category: "E-commerce · Web",
    description:
      "Frontend development for Epli’s e-commerce experience, creating a polished and responsive storefront across Apple’s product ecosystem. The platform brings together product discovery, promotions, services and commerce in a clear, highly visual shopping experience.",
    image: "/epli.png",
    imageAlt:
      "Epli e-commerce storefront with Apple products presented in a wide editorial layout.",
    imagePosition: "object-center",
  },
  {

    slug: "skagi",
    website: "https://www.skagi.is",
    title: "Skagi",
    category: "Financial platform · Web",
    description:
      "Frontend development for Skagi’s digital platform, combining a modern content experience with live financial data. Integrated with Keldan to transform up-to-date market information into clear, interactive data visualizations.",
    image: "/skagi_new.png",
    imageAlt:
      "Skagi financial platform interface showing market data and charts in a restrained editorial crop.",
    imagePosition: "object-center",
  },
] as const;

export function SelectedWork() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="pb-16 pt-8 md:pb-24 md:pt-10 lg:pb-28 lg:pt-14"
    >
      <Container>
        <div className="flex items-baseline justify-between pt-6 md:pt-8 lg:pt-10">
          <p
            id="selected-work-heading"
            className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-secondary)]"
          >
            Selected Work
          </p>
          <p
            aria-hidden="true"
            className="font-mono text-[11px] tracking-[0.06em] text-[var(--color-text-muted)]"
          >
            (03)
          </p>
        </div>

        <div className="mt-2 md:mt-4">
          {featuredProjects.map(({ slug, ...project }, i) => (
            <ProjectFeature
              key={slug}
              index={i + 1}
              tags={getProject(slug)?.technologies}
              {...project}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
