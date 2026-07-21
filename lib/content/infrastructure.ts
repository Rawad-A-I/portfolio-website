export type InfrastructureService = {
  name: string;
  role: string;
  stack: string[];
};

export type InfrastructureDatabase = {
  name: string;
  use: string;
};

export type InfrastructureDeploy = {
  title: string;
  description: string;
};

export const INFRASTRUCTURE_APIS: InfrastructureService[] = [
  {
    name: "Next.js App Router",
    role: "Server components, route handlers, and API endpoints for portfolio and product features.",
    stack: ["Next.js 16", "TypeScript", "Zod validation"],
  },
  {
    name: "Django REST Framework",
    role: "CRUD APIs, admin interfaces, and ORM-backed business logic for data-heavy applications.",
    stack: ["Python", "Django", "PostgreSQL", "JWT auth"],
  },
  {
    name: "FastAPI services",
    role: "Lightweight async endpoints for microservices, webhooks, and integration layers.",
    stack: ["Python", "FastAPI", "Pydantic", "Uvicorn"],
  },
  {
    name: "Contact & notification layer",
    role: "Form submission handling, email dispatch, and webhook receivers with structured error responses.",
    stack: ["Next.js API routes", "Resend / SMTP", "Rate limiting"],
  },
];

export const INFRASTRUCTURE_DATABASES: InfrastructureDatabase[] = [
  {
    name: "PostgreSQL",
    use: "Primary relational store for user accounts, invoices, and transactional workflows in Django and FastAPI backends.",
  },
  {
    name: "IndexedDB",
    use: "Client-side persistence in MakerMargin and Local Kanban for offline-first reads and writes with sync-on-reconnect patterns.",
  },
  {
    name: "Redis",
    use: "Session caching, rate-limit counters, and short-lived job queues in production deployments.",
  },
  {
    name: "SQLite",
    use: "Local development and lightweight prototypes where a full Postgres instance isn't required.",
  },
];

export const INFRASTRUCTURE_DEPLOY: InfrastructureDeploy[] = [
  {
    title: "Vercel (frontend)",
    description:
      "Next.js portfolio and static assets deployed with preview branches on every pull request and production on merge to main.",
  },
  {
    title: "Docker containers",
    description:
      "Python backends packaged with multi-stage builds, environment variables for secrets, and health-check endpoints.",
  },
  {
    title: "GitHub Actions CI",
    description:
      "Lint, type-check, and build on push. Failed checks block merge; artifacts cached for faster subsequent runs.",
  },
  {
    title: "Environment separation",
    description:
      "Distinct dev, staging, and production configs. Secrets in platform env vars — never committed to the repository.",
  },
  {
    title: "Monitoring & logs",
    description:
      "Structured logging, uptime checks, and error tracking hooks for early detection of regressions after deploy.",
  },
];
