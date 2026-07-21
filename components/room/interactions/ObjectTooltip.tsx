"use client";

import { Html } from "@react-three/drei";

type ObjectTooltipProps = {
  label: string;
  tagline: string;
};

export function ObjectTooltip({ label, tagline }: ObjectTooltipProps) {
  return (
    <Html
      center
      distanceFactor={8}
      position={[0, 0.85, 0]}
      style={{ pointerEvents: "none" }}
    >
      <div className="rounded-md border border-gold/40 bg-parchment/95 px-3 py-2 text-center shadow-lg backdrop-blur-sm">
        <p className="font-display text-sm font-semibold text-ink">{label}</p>
        <p className="text-xs text-ink-muted">{tagline}</p>
        <p className="mt-1 text-[10px] uppercase tracking-wide text-clay">
          Click to open
        </p>
      </div>
    </Html>
  );
}
