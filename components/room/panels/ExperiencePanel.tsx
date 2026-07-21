import { EXPERIENCE } from "@/lib/content/experience";

export function ExperiencePanel() {
  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-ink-muted">
        Roles, internships, and freelance work — a chronological view of where
        I&apos;ve built and learned.
      </p>

      <ol className="relative space-y-0 border-l-2 border-gold/30 pl-6">
        {EXPERIENCE.map((entry, index) => (
          <li key={`${entry.company}-${index}`} className="relative pb-8 last:pb-0">
            <span
              className="absolute -left-[calc(0.75rem+1px)] top-1.5 size-3 rounded-full border-2 border-gold bg-cream"
              aria-hidden
            />
            {entry.period ? (
              <p className="font-mono text-[11px] font-medium uppercase tracking-wider text-gold">
                {entry.period}
              </p>
            ) : null}
            <h3
              className={`${entry.period ? "mt-1" : ""} font-display text-base font-semibold text-ink`}
            >
              {entry.role}
            </h3>
            <p className="text-sm font-medium text-clay">{entry.company}</p>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {entry.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
