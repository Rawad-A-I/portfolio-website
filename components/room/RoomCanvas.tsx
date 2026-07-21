"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import type { RoomPanelSelection } from "@/lib/room/types";
import { RoomDemandInvalidator } from "./RoomDemandInvalidator";
import { RoomScene } from "./RoomScene";

type RoomCanvasProps = {
  onPanelSelect: (selection: RoomPanelSelection) => void;
  activeSelection: RoomPanelSelection | null;
};

function CanvasLoader() {
  return (
    <mesh>
      <boxGeometry args={[0.5, 0.5, 0.5]} />
      <meshStandardMaterial color="#d4a853" wireframe />
    </mesh>
  );
}

export function RoomCanvas({
  onPanelSelect,
  activeSelection,
}: RoomCanvasProps) {
  return (
    <div className="fixed inset-0 bg-library">
      <Canvas
        camera={{ position: [0, 1.6, 0], fov: 60, near: 0.1, far: 30 }}
        gl={{ antialias: true, alpha: false }}
        dpr={[1, 2]}
        frameloop="demand"
        style={{ touchAction: "none" }}
      >
        <RoomDemandInvalidator />
        <Suspense fallback={<CanvasLoader />}>
          <RoomScene
            onPanelSelect={onPanelSelect}
            activeSelection={activeSelection}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
