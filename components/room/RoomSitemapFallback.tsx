"use client";

import { IDENTITY } from "@/lib/content/identity";
import { PROJECTS } from "@/lib/projects";
import { SKILL_DRAWERS } from "@/lib/content/skills";
import { getAllRoomObjects } from "@/lib/room/objectRegistry";
import type { RoomObjectId } from "@/lib/room/types";

type RoomSitemapFallbackProps = {
  onSelect: (id: RoomObjectId) => void;
};

const SECTION_COUNT = 11;

export function RoomSitemapFallback({ onSelect }: RoomSitemapFallbackProps) {
  const objects = getAllRoomObjects();

  return (
    <div className="min-h-screen bg-parchment px-6 py-12">
      <div className="mx-auto max-w-2xl">
        <header className="mb-10">
          <p className="text-sm uppercase tracking-widest text-clay">
            Accessible navigation
          </p>
          <h1 className="mt-2 font-display text-3xl font-semibold text-ink">
            {IDENTITY.name}
          </h1>
          <p className="mt-1 text-lg text-ink-muted">{IDENTITY.title}</p>
          <p className="mt-3 text-ink-muted">{IDENTITY.bio}</p>
          <p className="mt-3 text-sm text-ink-muted">
            Reduced motion is enabled. Explore each of the {SECTION_COUNT}{" "}
            sections below instead of the 3D room experience.
          </p>
        </header>

        <section className="mb-10" aria-labelledby="fallback-projects">
          <h2
            id="fallback-projects"
            className="mb-3 font-display text-xl font-semibold text-ink"
          >
            Projects
          </h2>
          <ul className="space-y-2 text-sm text-ink-muted">
            {PROJECTS.slice(0, 4).map((project) => (
              <li key={project.slug}>
                <span className="font-medium text-ink">{project.title}</span>
                {" — "}
                {project.description}
              </li>
            ))}
          </ul>
        </section>

        <section className="mb-10" aria-labelledby="fallback-skills">
          <h2
            id="fallback-skills"
            className="mb-3 font-display text-xl font-semibold text-ink"
          >
            Skills
          </h2>
          <p className="text-sm text-ink-muted">
            {SKILL_DRAWERS.map((d) => d.label).join(" · ")}
          </p>
        </section>

        <nav aria-label="Portfolio sections">
          <ul className="space-y-3">
            {objects.map((object, index) => (
              <li key={object.id}>
                <button
                  type="button"
                  onClick={() => onSelect(object.id)}
                  className="flex w-full items-center justify-between rounded-lg border border-gold/25 bg-cream px-5 py-4 text-left transition hover:border-gold/50 hover:bg-parchment-light focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
                >
                  <span className="flex items-start gap-3">
                    <span
                      className="mt-1 flex size-6 shrink-0 items-center justify-center rounded-full bg-parchment text-xs font-medium text-ink-muted"
                      aria-hidden
                    >
                      {index + 1}
                    </span>
                    <span>
                      <span className="block font-display text-lg font-medium text-ink">
                        {object.label}
                      </span>
                      <span className="mt-0.5 block text-sm text-ink-muted">
                        {object.tagline}
                      </span>
                    </span>
                  </span>
                  <span
                    className="ml-4 size-3 shrink-0 rounded-full"
                    style={{ backgroundColor: object.glowColor }}
                    aria-hidden
                  />
                </button>
              </li>
            ))}
          </ul>
        </nav>

        {objects.length !== SECTION_COUNT ? (
          <p className="mt-6 text-sm text-clay" role="status">
            Expected {SECTION_COUNT} sections; {objects.length} registered.
          </p>
        ) : null}
      </div>
    </div>
  );
}
