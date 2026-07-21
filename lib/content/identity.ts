export type IdentityContent = {
  name: string;
  title: string;
  location: string;
  bio: string;
  highlights: string[];
};

export const IDENTITY: IdentityContent = {
  name: "Rawad Abou Ibrahim",
  title: "Full-Stack Software Engineer",
  location: "Hamra, Beirut, Lebanon",
  bio: "Engineer based in Hamra, Beirut, building full-stack web applications with Next.js, React, and Python backends. I focus on offline-first UX, clean API design, and interfaces that stay usable when the network doesn't cooperate.",
  highlights: [
    "Shipped MakerMargin, Fawtir, and Budgeter 101 — tools for makers and everyday workflows",
    "Comfortable across React/Next.js frontends and Django, FastAPI, and Node backends",
    "Experience with Shopify theme development, local-first storage, and accessible UI patterns",
    "Open-source contributor — projects and experiments on GitHub (@Rawad-A-I)",
  ],
};
