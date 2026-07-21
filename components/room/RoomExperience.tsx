"use client";

import dynamic from "next/dynamic";
import { Suspense, useCallback, useState, useSyncExternalStore } from "react";
import { LAZY_PANELS } from "@/lib/room/lazyPanels";
import { getRoomObject, getRoomObjectByPanelKey } from "@/lib/room/objectRegistry";
import { useAmbientAudio } from "@/lib/room/useAmbientAudio";
import type { RoomObjectId, RoomObjectPanelKey, RoomPanelSelection } from "@/lib/room/types";
import { PanelShell } from "./panels/PanelShell";
import { RoomHUD } from "./RoomHUD";
import { RoomSitemapFallback } from "./RoomSitemapFallback";

const RoomCanvas = dynamic(
  () => import("./RoomCanvas").then((mod) => mod.RoomCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="fixed inset-0 flex items-center justify-center bg-parchment">
        <div className="text-center">
          <div className="mx-auto mb-4 size-10 animate-pulse rounded-full border-2 border-gold/40 border-t-gold" />
          <p className="font-display text-lg text-ink">Entering the study…</p>
        </div>
      </div>
    ),
  },
);

function PanelLoading() {
  return (
    <div className="flex items-center justify-center py-12">
      <div className="size-8 animate-pulse rounded-full border-2 border-gold/40 border-t-gold" />
    </div>
  );
}

function PanelPlaceholder({ panelKey }: { panelKey: string }) {
  return (
    <p className="text-ink-muted">
      {panelKey.charAt(0).toUpperCase() + panelKey.slice(1)} panel content will
      be added soon.
    </p>
  );
}

function PanelContent({ panelKey }: { panelKey: RoomObjectPanelKey }) {
  const LazyPanel = LAZY_PANELS[panelKey];

  if (LazyPanel) {
    return (
      <Suspense fallback={<PanelLoading />}>
        <LazyPanel />
      </Suspense>
    );
  }

  const mapped = getRoomObjectByPanelKey(panelKey);
  if (mapped?.panelComponent) {
    const Panel = mapped.panelComponent;
    return <Panel />;
  }

  return <PanelPlaceholder panelKey={panelKey} />;
}

function toSelection(id: RoomObjectId): RoomPanelSelection {
  const object = getRoomObject(id);
  return {
    objectId: id,
    panelKey: object.panelKey,
    title: object.label,
    tagline: object.tagline,
  };
}

const subscribeNoop = () => () => {};

const getClientSnapshot = () => true;
const getServerSnapshot = () => false;

function subscribeReducedMotion(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onStoreChange);
  return () => media.removeEventListener("change", onStoreChange);
}

const getReducedMotionSnapshot = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function RoomExperience() {
  const mounted = useSyncExternalStore(
    subscribeNoop,
    getClientSnapshot,
    getServerSnapshot,
  );
  const prefersReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false,
  );
  const [activeSelection, setActiveSelection] =
    useState<RoomPanelSelection | null>(null);
  const { enabled: audioEnabled, toggle: toggleAudio } = useAmbientAudio();

  const handleClosePanel = useCallback(() => {
    setActiveSelection(null);
  }, []);

  const handleSelectObject = useCallback((id: RoomObjectId) => {
    setActiveSelection(toSelection(id));
  }, []);

  if (!mounted) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-parchment">
        <div className="mx-auto mb-4 size-10 animate-pulse rounded-full border-2 border-gold/40 border-t-gold" />
      </div>
    );
  }

  return (
    <>
      {prefersReducedMotion ? (
        <RoomSitemapFallback onSelect={handleSelectObject} />
      ) : (
        <>
          <RoomCanvas
            onPanelSelect={setActiveSelection}
            activeSelection={activeSelection}
          />
          <RoomHUD
            onSelectObject={handleSelectObject}
            audioEnabled={audioEnabled}
            onToggleAudio={toggleAudio}
          />
        </>
      )}

      {activeSelection ? (
        <PanelShell
          open
          title={activeSelection.title}
          tagline={activeSelection.tagline}
          onClose={handleClosePanel}
        >
          <PanelContent panelKey={activeSelection.panelKey} />
        </PanelShell>
      ) : null}
    </>
  );
}
