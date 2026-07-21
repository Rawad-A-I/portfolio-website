export type Project = {
  title: string;
  slug: string;
  description: string;
  tags: string[];
  href?: string;
};

export const PROJECTS: Project[] = [
  {
    title: "MakerMargin",
    slug: "maker-margin",
    description: "Offline-first invoice management for makers",
    tags: ["Next.js", "IndexedDB"],
  },
  {
    title: "Fawtir",
    slug: "fawtir",
    description: "Invoice workflow tooling with structured data flows",
    tags: ["React", "API"],
  },
  {
    title: "Local Kanban",
    slug: "local-kanban",
    description: "Browser-based task board with local persistence",
    tags: ["React", "Storage"],
  },
  {
    title: "Reddit Alternative",
    slug: "reddit-alternative",
    description: "Community platform prototype with full-stack auth",
    tags: ["Full-stack", "Auth"],
  },
  {
    title: "A2Z Shopify Theme",
    slug: "a2z-shopify-theme",
    description: "Custom storefront theme with modular sections",
    tags: ["Liquid", "Shopify"],
  },
  {
    title: "Budgeter 101",
    slug: "budgeter-101",
    description: "Personal finance tracker with clear categorization",
    tags: ["React", "Charts"],
  },
];

export const SKILL_GROUPS = [
  {
    name: "Frontend",
    items: ["React 19", "Next.js 16", "Tailwind 4", "TypeScript"],
  },
  {
    name: "Backend",
    items: ["Node.js", "REST APIs", "PostgreSQL", "Validation"],
  },
  {
    name: "Craft",
    items: ["Shopify Liquid", "IndexedDB", "Accessibility", "Testing"],
  },
] as const;

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;
