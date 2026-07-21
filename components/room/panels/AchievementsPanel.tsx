import {
  ACHIEVEMENT_AWARDS,
  ACHIEVEMENT_MILESTONES,
  ACHIEVEMENT_RECOGNITION,
  type AchievementEntry,
} from "@/lib/content/achievements";

function AchievementSection({
  heading,
  entries,
}: {
  heading: string;
  entries: AchievementEntry[];
}) {
  return (
    <section>
      <h3 className="font-display text-lg font-semibold text-ink">{heading}</h3>
      {entries.length === 0 ? (
        <p className="mt-3 text-sm text-ink-muted">No entries yet.</p>
      ) : (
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
              <p className="mt-1 text-xs font-medium uppercase tracking-wide text-clay">
                {entry.context}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {entry.description}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function AchievementsPanel() {
  const totalCount =
    ACHIEVEMENT_AWARDS.length +
    ACHIEVEMENT_MILESTONES.length +
    ACHIEVEMENT_RECOGNITION.length;

  return (
    <div className="space-y-8">
      <p className="text-sm leading-relaxed text-ink-muted">
        Awards, milestones, and recognition — the shelf where finished work earns
        a place to be remembered.
      </p>

      {totalCount === 0 ? (
        <p className="rounded-lg border border-dashed border-gold/25 bg-parchment-light/40 px-4 py-6 text-center text-sm text-ink-muted">
          No achievements listed yet.
        </p>
      ) : (
        <>
          <AchievementSection heading="Awards" entries={ACHIEVEMENT_AWARDS} />
          <AchievementSection
            heading="Milestones"
            entries={ACHIEVEMENT_MILESTONES}
          />
          <AchievementSection
            heading="Recognition"
            entries={ACHIEVEMENT_RECOGNITION}
          />
        </>
      )}
    </div>
  );
}
