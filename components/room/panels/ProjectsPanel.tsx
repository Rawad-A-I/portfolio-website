import { PROJECTS, SKILL_GROUPS } from "@/lib/content/projects";

export function ProjectsPanel() {
  return (
    <div className="space-y-8">
      <div>
        <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-lumos">
          Featured work
        </p>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted">
          Selected builds from the workshop — apps, themes, and experiments.
        </p>
      </div>

      <ul className="space-y-4">
        {PROJECTS.map((project) => (
          <li
            key={project.slug}
            className="rounded-lg border border-gold/20 bg-parchment-light p-4 transition hover:border-lumos/35"
          >
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-display text-lg font-semibold text-ink">
                {project.title}
              </h3>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-ink-muted">
                {project.slug}
              </span>
            </div>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
              {project.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded bg-cream px-2 py-0.5 font-mono text-[10px] text-lumos"
                >
                  {tag}
                </span>
              ))}
            </div>
            {project.href ? (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block text-sm font-medium text-lumos underline-offset-2 hover:underline"
              >
                View project
              </a>
            ) : (
              <p className="mt-3 font-mono text-[10px] text-gold/80">
                No live link yet
              </p>
            )}
          </li>
        ))}
      </ul>

      <div>
        <h3 className="font-display text-lg font-semibold text-ink">
          Stack highlights
        </h3>
        <div className="mt-3 space-y-3">
          {SKILL_GROUPS.map((group) => (
            <div key={group.name}>
              <p className="text-xs font-medium uppercase tracking-wide text-clay">
                {group.name}
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                {group.items.join(" · ")}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
