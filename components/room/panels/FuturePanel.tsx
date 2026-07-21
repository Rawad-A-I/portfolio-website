import { FUTURE_GOALS, TECH_TO_LEARN } from "@/lib/content/future";

export function FuturePanel() {
  return (
    <div className="space-y-8">
      <p className="text-sm leading-relaxed text-ink-muted">
        Looking ahead — goals on the horizon and technologies worth exploring
        next.
      </p>

      <section>
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
          Goals
        </h3>
        <ul className="mt-3 space-y-3">
          {FUTURE_GOALS.map((goal) => (
            <li
              key={goal.title}
              className="rounded-lg border border-gold/20 bg-parchment-light/60 px-4 py-3"
            >
              <h4 className="font-display text-base font-semibold text-ink">
                {goal.title}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {goal.description}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-ink">
          Tech to learn
        </h3>
        <ul className="mt-3 space-y-3">
          {TECH_TO_LEARN.map((item) => (
            <li
              key={item.name}
              className="rounded-lg border border-gold/15 bg-cream/80 px-4 py-3"
            >
              <h4 className="font-display text-base font-semibold text-ink">
                {item.name}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {item.reason}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
