import {
  INFRASTRUCTURE_APIS,
  INFRASTRUCTURE_DATABASES,
  INFRASTRUCTURE_DEPLOY,
} from "@/lib/content/infrastructure";

export function InfrastructurePanel() {
  return (
    <div className="space-y-8">
      <p className="text-sm leading-relaxed text-ink-muted">
        Backend systems and deployment — how services, data stores, and pipelines
        fit together behind the scenes.
      </p>

      <section>
        <h3 className="font-display text-lg font-semibold text-ink">APIs</h3>
        <ul className="mt-3 space-y-3">
          {INFRASTRUCTURE_APIS.map((service) => (
            <li
              key={service.name}
              className="rounded-lg border border-gold/20 bg-parchment-light/60 px-4 py-3"
            >
              <h4 className="font-display text-base font-semibold text-ink">
                {service.name}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {service.role}
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {service.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded bg-cream px-2 py-0.5 font-mono text-[10px] text-lumos"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="font-display text-lg font-semibold text-ink">Databases</h3>
        <ul className="mt-3 space-y-3">
          {INFRASTRUCTURE_DATABASES.map((database) => (
            <li
              key={database.name}
              className="rounded-lg border border-gold/20 bg-parchment-light/60 px-4 py-3"
            >
              <h4 className="font-display text-base font-semibold text-ink">
                {database.name}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {database.use}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h3 className="font-display text-lg font-semibold text-ink">Deploy</h3>
        <ul className="mt-3 space-y-3">
          {INFRASTRUCTURE_DEPLOY.map((step) => (
            <li
              key={step.title}
              className="rounded-lg border border-lumos/20 bg-parchment-light/40 px-4 py-3"
            >
              <h4 className="font-display text-base font-semibold text-ink">
                {step.title}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
