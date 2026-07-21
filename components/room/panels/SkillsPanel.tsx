"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { SKILL_DRAWERS } from "@/lib/content/skills";

export function SkillsPanel() {
  const [openId, setOpenId] = useState<string | null>(
    SKILL_DRAWERS[0]?.id ?? null,
  );

  return (
    <div className="space-y-4">
      <p className="text-sm leading-relaxed text-ink-muted">
        Open a drawer to browse the tools and technologies I reach for most often.
      </p>

      <div className="space-y-3">
        {SKILL_DRAWERS.map((drawer) => {
          const isOpen = openId === drawer.id;

          return (
            <div
              key={drawer.id}
              className="overflow-hidden rounded-lg border border-gold/25 bg-parchment-light"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : drawer.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition hover:bg-cream/80"
              >
                <span className="flex items-center gap-3">
                  <span
                    className="inline-block h-2 w-6 rounded-sm bg-gradient-to-r from-[#8b6914] to-[#5c4520]"
                    aria-hidden
                  />
                  <span className="font-display text-base font-semibold text-ink">
                    {drawer.label}
                  </span>
                </span>
                <ChevronDown
                  className={`size-4 shrink-0 text-clay transition-transform ${isOpen ? "rotate-180" : ""}`}
                  aria-hidden
                />
              </button>

              <div
                className={`grid transition-[grid-template-rows] duration-200 ease-out ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <ul className="flex flex-wrap gap-2 border-t border-gold/15 px-4 py-3">
                    {drawer.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-md border border-ink/10 bg-cream px-3 py-1.5 font-mono text-xs text-ink-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
