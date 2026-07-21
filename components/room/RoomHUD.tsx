"use client";

import { getAllRoomObjects } from "@/lib/room/objectRegistry";
import type { RoomObjectId } from "@/lib/room/types";
import { useCallback, useEffect, useRef, useState } from "react";

type RoomHUDProps = {
  prompt?: string;
  onSelectObject: (id: RoomObjectId) => void;
  audioEnabled: boolean;
  onToggleAudio: () => void;
};

export function RoomHUD({
  prompt = "Drag to look around · Click objects to explore · Press M for menu",
  onSelectObject,
  audioEnabled,
  onToggleAudio,
}: RoomHUDProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstItemRef = useRef<HTMLButtonElement>(null);
  const objects = getAllRoomObjects();

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "m" || event.key === "M") {
        if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
          return;
        }
        event.preventDefault();
        setMenuOpen((open) => !open);
      }
      if (event.key === "Escape" && menuOpen) {
        closeMenu();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    if (menuOpen) {
      firstItemRef.current?.focus();
    }
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;

    const onPointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        closeMenu();
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [menuOpen, closeMenu]);

  const handleMenuKeyDown = (event: React.KeyboardEvent) => {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    event.preventDefault();

    const items = menuRef.current?.querySelectorAll<HTMLButtonElement>("[data-sitemap-item]");
    if (!items?.length) return;

    const current = document.activeElement;
    const index = Array.from(items).indexOf(current as HTMLButtonElement);
    const next =
      event.key === "ArrowDown"
        ? items[(index + 1) % items.length]
        : items[(index - 1 + items.length) % items.length];
    next?.focus();
  };

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 bottom-6 z-40 flex justify-center px-4">
        <div className="flex items-center gap-2">
          <div className="rounded-full border border-gold/30 bg-parchment/90 px-4 py-2 text-sm text-ink-muted shadow-lg backdrop-blur-sm">
            {prompt}
          </div>
        </div>
      </div>

      <div className="pointer-events-auto fixed right-4 top-4 z-50 flex flex-col items-end gap-2">
        <button
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          aria-controls="room-sitemap-menu"
          className="rounded-full border border-gold/30 bg-parchment/90 px-3 py-2 text-sm text-ink shadow-lg backdrop-blur-sm transition hover:border-gold/50"
        >
          <span className="sr-only">Open section menu</span>
          <span aria-hidden>M</span>
          <span className="ml-1.5 hidden sm:inline">Sections</span>
        </button>

        <button
          type="button"
          onClick={onToggleAudio}
          aria-pressed={audioEnabled}
          aria-label={audioEnabled ? "Mute ambient audio" : "Enable ambient audio"}
          className="rounded-full border border-gold/30 bg-parchment/90 px-3 py-2 text-sm text-ink shadow-lg backdrop-blur-sm transition hover:border-gold/50"
        >
          {audioEnabled ? "🔊" : "🔇"}
          <span className="ml-1.5 hidden sm:inline">
            {audioEnabled ? "Audio on" : "Audio off"}
          </span>
        </button>
      </div>

      {menuOpen ? (
        <div
          id="room-sitemap-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio sections"
          onKeyDown={handleMenuKeyDown}
          className="pointer-events-auto fixed inset-x-4 top-16 z-50 mx-auto max-h-[70vh] max-w-md overflow-y-auto rounded-xl border border-gold/30 bg-parchment/95 p-4 shadow-2xl backdrop-blur-md sm:inset-x-auto sm:right-4 sm:left-auto"
        >
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold text-ink">
              Sections
            </h2>
            <button
              type="button"
              onClick={closeMenu}
              className="rounded-md px-2 py-1 text-sm text-ink-muted hover:bg-cream hover:text-ink"
            >
              Close
            </button>
          </div>
          <nav aria-label="Room sections">
            <ul className="space-y-1">
              {objects.map((object, index) => (
                <li key={object.id}>
                  <button
                    ref={index === 0 ? firstItemRef : undefined}
                    type="button"
                    data-sitemap-item
                    onClick={() => {
                      onSelectObject(object.id);
                      closeMenu();
                    }}
                    className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left transition hover:bg-cream"
                  >
                    <span
                      className="size-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: object.glowColor }}
                      aria-hidden
                    />
                    <span>
                      <span className="block text-sm font-medium text-ink">
                        {object.label}
                      </span>
                      <span className="block text-xs text-ink-muted">
                        {object.tagline}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <p className="mt-3 text-xs text-ink-muted">
            Press M to toggle · ↑↓ to navigate · Esc to close
          </p>
        </div>
      ) : null}
    </>
  );
}
