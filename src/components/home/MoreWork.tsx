import { Container } from "@/components/layout/Container";
import { MoreWorkItem } from "./MoreWorkItem";

const moreWorkProjects = [
  {
    title: "Heilsuvera",
    slug: "heilsuvera",
    website: "https://www.heilsuvera.is/heilsuheimur/",
    category: "Interactive health tools · Web",
    description:
      "Assessments, calculators and configurable health experiences.",
  },
  {
    title: "Distica",
    slug: "distica",
    website: "https://www.distica.is",
    category: "Healthcare / E-commerce · Web",
    description:
      "Digital commerce platform for Iceland's healthcare sector.",
  },
  {
    title: "Velvera",
    slug: "velvera",
    website: "https://www.velvera.is",
    category: "E-commerce · Web",
    description: "Beauty and wellness retail experience.",
  },
] as const;

export function MoreWork() {
  return (
    <section className="pb-24 pt-4 md:pb-32 md:pt-8 lg:pb-40 lg:pt-10">
      <Container>
        <div className="flex items-baseline justify-between pt-6 md:pt-8 lg:pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-secondary)]">
            More Work
          </p>
          <p
            aria-hidden="true"
            className="font-mono text-[11px] tracking-[0.06em] text-[var(--color-text-muted)]"
          >
            ({String(moreWorkProjects.length).padStart(2, "0")})
          </p>
        </div>

        <div className="mt-8 border-t border-[var(--color-border)] md:mt-10">
          {moreWorkProjects.map((project, i) => (
            <MoreWorkItem key={project.slug} index={i + 4} {...project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
