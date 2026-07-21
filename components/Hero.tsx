import { Constellation } from "@/components/Constellation";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-parchment">
      <Constellation />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(46,31,16,0.06)_100%)]"
      />

      <div className="relative mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-20 lg:gap-8 lg:px-12 lg:py-28">
        <p className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-gold/50 bg-parchment-light px-4 py-1.5 font-mono text-xs text-ink-muted">
          <span className="text-gold">✦</span>
          Software Engineer · Beirut, Lebanon
        </p>

        <h1 className="animate-fade-up-delay-1 max-w-3xl font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-[3.5rem]">
          Crafting digital experiences with quiet magic.
        </h1>

        <p className="animate-fade-up-delay-2 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
          Full-stack engineer building thoughtful tools — from offline-first apps
          to Shopify themes. Professional craft, enchanted attention to detail.
        </p>

        <div className="animate-fade-up-delay-3 flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
          <a
            href="#projects"
            className="cta-glow inline-flex h-12 items-center justify-center rounded-xl bg-clay px-7 font-sans text-[15px] font-semibold text-cream"
          >
            View Projects
          </a>
          <a
            href="#contact"
            className="inline-flex h-12 items-center justify-center rounded-xl border-[1.5px] border-ink/30 px-7 font-sans text-[15px] font-medium text-ink transition-colors hover:border-ink/50 hover:bg-parchment-light"
          >
            Get in Touch
          </a>
        </div>
      </div>
    </section>
  );
}
