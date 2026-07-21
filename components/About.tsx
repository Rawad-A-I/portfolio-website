export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-parchment-light py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-12">
        <p className="font-mono text-[13px] font-medium uppercase tracking-wider text-clay">
          About
        </p>
        <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-ink lg:text-4xl">
          Engineer with an archivist&apos;s care.
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-[1.7] text-ink-muted sm:text-lg">
          Based in Hamra, Beirut. I build reliable full-stack applications with
          React, Next.js, and pragmatic backend tooling. I care about offline
          resilience, accessible UI, and code that reads like well-kept notes.
        </p>
      </div>
    </section>
  );
}
