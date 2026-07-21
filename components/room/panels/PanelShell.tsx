"use client";

import { useEffect, useId, useRef } from "react";
import { X } from "lucide-react";

type PanelShellProps = {
  open: boolean;
  title: string;
  tagline?: string;
  onClose: () => void;
  children?: React.ReactNode;
};

export function PanelShell({
  open,
  title,
  tagline,
  onClose,
  children,
}: PanelShellProps) {
  const panelRef = useRef<HTMLElement>(null);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;

    const previousFocus = document.activeElement as HTMLElement | null;
    panelRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <button
        type="button"
        aria-label="Close panel"
        className="absolute inset-0 bg-ink/35 backdrop-blur-[2px]"
        onClick={onClose}
      />
      <section
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-gold/25 bg-cream shadow-2xl"
      >
        <header className="flex items-start justify-between gap-4 border-b border-gold/20 px-6 py-5">
          <div>
            <h2
              id={titleId}
              className="font-display text-2xl font-semibold text-ink"
            >
              {title}
            </h2>
            {tagline ? (
              <p className="mt-1 text-sm text-ink-muted">{tagline}</p>
            ) : null}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-ink-muted transition hover:bg-parchment hover:text-ink"
            aria-label="Close"
          >
            <X className="size-5" />
          </button>
        </header>
        <div className="flex-1 overflow-y-auto px-6 py-5">{children}</div>
      </section>
    </div>
  );
}
