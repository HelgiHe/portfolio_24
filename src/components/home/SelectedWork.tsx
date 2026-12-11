import { Container } from "@/components/layout/Container";
import { projects } from "@/data/projects";
import { ProjectFeature } from "./ProjectFeature";

const featuredProjects = projects.filter(
  (project) => project.featured && project.externalLink,
);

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
            ({String(featuredProjects.length).padStart(2, "0")})
          </p>
        </div>

        <div className="mt-2 md:mt-4">
          {featuredProjects.map((project, i) => (
            <ProjectFeature
              key={project.slug}
              index={i + 1}
              title={project.title}
              category={project.category}
              description={project.description}
              website={project.externalLink!}
              image={project.heroImage.src}
              imageAlt={project.heroImage.alt}
              imagePosition={project.heroImage.position}
              tags={project.technologies}
              priority={i === 0}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
