export type SkillDrawer = {
  id: string;
  label: string;
  items: string[];
};

export const SKILL_DRAWERS: SkillDrawer[] = [
  {
    id: "frontend",
    label: "Frontend",
    items: [
      "React 19",
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS 4",
      "React Three Fiber",
      "Responsive design",
      "Accessibility (WCAG basics)",
    ],
  },
  {
    id: "backend",
    label: "Backend",
    items: [
      "Python",
      "Django",
      "FastAPI",
      "Node.js",
      "REST API design",
      "PostgreSQL",
      "Authentication & sessions",
    ],
  },
  {
    id: "data",
    label: "Data & Storage",
    items: [
      "PostgreSQL",
      "SQLite",
      "IndexedDB",
      "Redis (caching)",
      "Schema migrations",
      "ORM (Django ORM, SQLAlchemy)",
    ],
  },
  {
    id: "platform",
    label: "Platform & Commerce",
    items: [
      "Shopify Liquid",
      "Theme sections & snippets",
      "Webhook integrations",
      "Static site generation",
      "Vercel deployment",
    ],
  },
  {
    id: "tools",
    label: "Tools & Workflow",
    items: [
      "Git & GitHub",
      "Docker",
      "CI/CD (GitHub Actions)",
      "ESLint & Prettier",
      "Vitest / Jest",
      "Figma (handoff)",
    ],
  },
  {
    id: "security",
    label: "Security & Quality",
    items: [
      "Input validation",
      "CSRF & XSS awareness",
      "Secure headers",
      "Rate limiting",
      "Error handling patterns",
      "Logging & monitoring basics",
    ],
  },
];
