import { IDENTITY } from "@/lib/content/identity";

export function IdentityPanel() {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-display text-xl font-semibold text-ink">
          {IDENTITY.name}
        </h3>
        <p className="mt-1 text-sm font-medium text-gold">{IDENTITY.title}</p>
        <p className="mt-1 text-sm text-ink-muted">{IDENTITY.location}</p>
      </div>

      <p className="leading-relaxed text-ink-muted">{IDENTITY.bio}</p>

      <section>
        <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-clay">
          Highlights
        </h4>
        <ul className="space-y-2">
          {IDENTITY.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm text-ink-muted"
            >
              <span
                className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold"
                aria-hidden
              />
              {item}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
