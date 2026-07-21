import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const content = (
    <>
      <div className="relative h-28 overflow-hidden rounded-t-2xl bg-[#0f1117]">
        <div className="absolute inset-0 bg-gradient-to-br from-lumos/20 via-transparent to-gold/10" />
        <div className="absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-widest text-lumos/70">
          {project.slug}
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-5">
        <h3 className="font-display text-xl font-semibold text-cream">
          {project.title}
        </h3>
        <p className="text-sm leading-relaxed text-gray-400">
          {project.description}
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded bg-library px-2 py-0.5 font-mono text-[10px] text-lumos"
            >
              {tag}
            </span>
          ))}
        </div>
        {!project.href ? (
          <p className="font-mono text-[10px] text-gold/80">No live link yet</p>
        ) : null}
      </div>
    </>
  );

  const cardClass = cn(
    "card-shimmer group flex flex-col overflow-hidden rounded-2xl border border-lumos/15 bg-library-alt",
    "transition-all duration-300 hover:-translate-y-2 hover:border-lumos/40 hover:shadow-[0_12px_40px_rgba(108,140,255,0.15)]",
  );

  if (project.href) {
    return (
      <a
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        className={cardClass}
      >
        {content}
      </a>
    );
  }

  return <article className={cardClass}>{content}</article>;
}
