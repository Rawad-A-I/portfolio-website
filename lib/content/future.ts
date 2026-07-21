export type FutureGoal = {
  title: string;
  description: string;
};

export type TechToLearn = {
  name: string;
  reason: string;
};

export const FUTURE_GOALS: FutureGoal[] = [
  {
    title: "Deepen systems design",
    description:
      "Move from single-app architecture to designing services with clear boundaries, caching layers, and graceful degradation under load.",
  },
  {
    title: "Ship production-grade SaaS",
    description:
      "Take MakerMargin or Fawtir from personal project to a polished product with billing, onboarding, and reliable sync.",
  },
  {
    title: "Contribute to open source",
    description:
      "Regular PRs to frameworks and libraries I use daily — Next.js ecosystem, Django packages, and accessibility tooling.",
  },
  {
    title: "Expand 3D & interactive UX",
    description:
      "Continue exploring React Three Fiber and WebGL for portfolio experiences and product dashboards that reward exploration.",
  },
  {
    title: "Mentorship & community",
    description:
      "Share learnings from Beirut's dev scene — blog posts, local meetups, and helping junior developers navigate full-stack paths.",
  },
];

/** @deprecated Use FUTURE_GOALS */
export const FUTURE = FUTURE_GOALS;

export const TECH_TO_LEARN: TechToLearn[] = [
  {
    name: "Rust",
    reason: "Performance-critical tooling and understanding memory-safe systems programming.",
  },
  {
    name: "Kubernetes",
    reason: "Orchestrate multi-service deployments beyond single-container Docker setups.",
  },
  {
    name: "GraphQL",
    reason: "Flexible data fetching for complex frontends with multiple resource types.",
  },
  {
    name: "WebAssembly",
    reason: "Run compute-heavy logic in the browser without sacrificing responsiveness.",
  },
  {
    name: "Machine learning basics",
    reason: "Integrate practical ML APIs and understand model limitations for product features.",
  },
  {
    name: "Advanced WebGL shaders",
    reason: "Custom materials and post-processing for richer 3D portfolio and product experiences.",
  },
];
