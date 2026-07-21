import { SKILL_GROUPS } from "@/lib/projects";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-20 bg-parchment py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <p className="font-mono text-[13px] font-medium uppercase tracking-wider text-clay">
          Skills &amp; Tools
        </p>
        <h2 className="mt-4 font-display text-3xl font-semibold text-ink lg:text-4xl">
          The spellbook
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => (
            <div
              key={group.name}
              className="rounded-xl border border-gold/25 bg-parchment-light p-5"
            >
              <h3 className="font-display text-lg font-semibold text-ink">
                {group.name}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-ink/10 bg-cream px-3 py-1.5 font-mono text-xs text-ink-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
