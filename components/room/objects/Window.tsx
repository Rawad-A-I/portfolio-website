"use client";

import {
  WINDOW_FRAME,
  WINDOW_HEIGHT,
  WINDOW_WIDTH,
} from "@/lib/room/dimensions";
import type { RoomObjectMeshProps } from "@/lib/room/types";
import { InteractiveObject } from "../interactions/InteractiveObject";
import { OutdoorScenery } from "./OutdoorScenery";

const WOOD_DARK = "#6b4f2a";
const GLASS_TINT = "#f5e6b8";

export function Window({ object, onSelect, isActive }: RoomObjectMeshProps) {
  const halfW = WINDOW_WIDTH / 2;
  const halfH = WINDOW_HEIGHT / 2;
  const paneW = WINDOW_WIDTH - WINDOW_FRAME * 2;
  const paneH = WINDOW_HEIGHT - WINDOW_FRAME * 2;
  const frame = WINDOW_FRAME;

  return (
    <InteractiveObject object={object} onSelect={onSelect} isActive={isActive}>
      {({ hovered, isActive: active }) => {
        const glow = hovered || active;
        const emissiveIntensity = hovered ? 0.5 : active ? 0.22 : 0.06;

        return (
          <group>
            {/* Slightly oversized so the opening never shows canvas/void edges */}
            <OutdoorScenery width={paneW * 1.06} height={paneH * 1.06} />

            <mesh position={[-halfW + frame / 2, 0, 0.02]}>
              <boxGeometry args={[frame, WINDOW_HEIGHT + frame * 0.4, 0.08]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
            </mesh>
            <mesh position={[halfW - frame / 2, 0, 0.02]}>
              <boxGeometry args={[frame, WINDOW_HEIGHT + frame * 0.4, 0.08]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
            </mesh>
            <mesh position={[0, halfH - frame / 2, 0.02]}>
              <boxGeometry args={[WINDOW_WIDTH, frame, 0.08]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
            </mesh>
            <mesh position={[0, -halfH + frame / 2, 0.02]}>
              <boxGeometry args={[WINDOW_WIDTH, frame, 0.08]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <boxGeometry args={[frame * 0.85, paneH, 0.06]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
            </mesh>
            <mesh position={[0, 0, 0.02]}>
              <boxGeometry args={[paneW, frame * 0.85, 0.06]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
            </mesh>

            <mesh position={[0, 0, 0.03]}>
              <planeGeometry args={[paneW, paneH]} />
              <meshStandardMaterial
                color={glow ? object.glowColor : GLASS_TINT}
                transparent
                opacity={0.12}
                emissive={object.glowColor}
                emissiveIntensity={emissiveIntensity}
                roughness={0.05}
                metalness={0.1}
                depthWrite={false}
              />
            </mesh>
          </group>
        );
      }}
    </InteractiveObject>
  );
}
