import {
  EDUCATION_DEGREES,
  EDUCATION_INTERNSHIPS,
  EDUCATION_CERTIFICATES,
  type EducationEntry,
} from "@/lib/content/education";

function EducationSection({
  heading,
  entries,
}: {
  heading: string;
  entries: EducationEntry[];
}) {
  if (entries.length === 0) return null;

  return (
    <section>
      <h3 className="font-display text-lg font-semibold text-ink">{heading}</h3>
      <ul className="mt-3 space-y-3">
        {entries.map((entry) => (
          <li
            key={`${heading}-${entry.title}-${entry.period}`}
            className="rounded-lg border border-gold/20 bg-parchment-light/60 px-4 py-3"
          >
            <div className="flex items-start justify-between gap-3">
              <h4 className="font-display text-base font-semibold text-ink">
                {entry.title}
              </h4>
              <span className="shrink-0 font-mono text-[10px] uppercase tracking-widest text-gold">
                {entry.period}
              </span>
            </div>
            {entry.institution ? (
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-clay">
                {entry.institution}
              </p>
            ) : null}
            {entry.description ? (
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {entry.description}
              </p>
            ) : null}
            {entry.href ? (
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <a
                  href={entry.href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-md border border-gold/20 bg-parchment-light/60 px-3 py-1 text-xs font-semibold text-gold hover:bg-parchment-light/75"
                >
                  Open PDF
                </a>
                <a
                  href={entry.href}
                  download
                  className="rounded-md border border-gold/20 bg-parchment-light/60 px-3 py-1 text-xs font-semibold text-gold hover:bg-parchment-light/75"
                >
                  Download
                </a>
              </div>
            ) : null}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function EducationPanel() {
  return (
    <div className="space-y-8">
      <p className="text-sm leading-relaxed text-ink-muted">
        Formal education on the learning shelf. Internships live on the Experience
        Wall.
      </p>

      <EducationSection heading="Degree timeline" entries={EDUCATION_DEGREES} />
      <EducationSection heading="Internship" entries={EDUCATION_INTERNSHIPS} />
      <EducationSection heading="Certificates" entries={EDUCATION_CERTIFICATES} />
    </div>
  );
}
