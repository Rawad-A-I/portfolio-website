import { Constellation } from "@/components/Constellation";
import { ProjectCard } from "@/components/ProjectCard";
import { PROJECTS } from "@/lib/projects";

export function Projects() {
  return (
    <section
      id="projects"
      className="relative scroll-mt-20 overflow-hidden bg-library py-20 lg:py-24"
    >
      <Constellation className="opacity-50" seed={7} count={20} />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-12">
        <p className="font-mono text-[13px] font-medium uppercase tracking-wider text-lumos">
          Featured Work
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-cream lg:text-4xl">
          Projects from the workshop
        </h2>
        <p className="mt-2 text-base text-gray-400">
          Six selected builds — dark band = technical depth
        </p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
