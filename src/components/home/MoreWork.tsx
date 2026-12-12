import { Container } from "@/components/layout/Container";
import { projects } from "@/data/projects";
import { MoreWorkItem } from "./MoreWorkItem";

const moreWorkProjects = projects.filter(
  (project) => !project.featured && project.externalLink,
);

export function MoreWork() {
  return (
    <section className="pb-24 pt-4 md:pb-32 md:pt-8 lg:pb-40 lg:pt-10">
      <Container>
        <div className="pt-6 md:pt-8 lg:pt-10">
          <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--color-text-secondary)]">
            More Work
          </p>
        </div>

        <div className="mt-8 border-t border-[var(--color-border)] md:mt-10">
          {moreWorkProjects.map((project) => (
            <MoreWorkItem
              key={project.slug}
              slug={project.slug}
              title={project.title}
              category={project.category}
              description={project.summary ?? project.description}
              website={project.externalLink!}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
