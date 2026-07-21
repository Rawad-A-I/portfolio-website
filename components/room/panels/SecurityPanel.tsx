import { SECURITY } from "@/lib/content/security";

export function SecurityPanel() {
  return (
    <div className="space-y-6">
      <p className="text-sm leading-relaxed text-ink-muted">
        Security practice notes and related work will live here when available.
      </p>

      {SECURITY.length === 0 ? (
        <p className="rounded-lg border border-dashed border-gold/25 bg-parchment-light/40 px-4 py-6 text-center text-sm text-ink-muted">
          No security entries listed yet.
        </p>
      ) : (
        <ul className="space-y-4">
          {SECURITY.map((item) => (
            <li
              key={item.title}
              className="rounded-lg border border-gold/20 bg-parchment-light/60 px-4 py-3"
            >
              <h3 className="font-display text-base font-semibold text-ink">
                {item.title}
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
