"use client";

import type { RoomObjectMeshProps } from "@/lib/room/types";
import { InteractiveObject } from "../interactions/InteractiveObject";

const WOOD_SHELF = "#7a5c2e";
const WOOD_DARK = "#5c4520";
const WOOD_BACK = "#6b4f2a";

const SHELF_WIDTH = 0.82;
const SHELF_DEPTH = 0.2;
const SHELF_THICKNESS = 0.03;
const LOWER_SHELF_Y = -0.14;
const UPPER_SHELF_Y = 0.18;

export function TrophyShelf({ object, onSelect, isActive }: RoomObjectMeshProps) {
  const glowColor = object.glowColor;

  return (
    <InteractiveObject
      object={object}
      onSelect={onSelect}
      isActive={isActive}
    >
      {({ hovered, isActive: active }) => {
        const glow = hovered ? 0.5 : active ? 0.22 : 0.06;

        return (
          <group>
            <mesh position={[0, 0, -SHELF_DEPTH / 2 - 0.01]}>
              <boxGeometry args={[SHELF_WIDTH + 0.05, 0.52, 0.02]} />
              <meshStandardMaterial color={WOOD_BACK} roughness={0.9} />
            </mesh>

            <mesh position={[-SHELF_WIDTH / 2 - 0.015, 0.02, 0]}>
              <boxGeometry args={[0.025, 0.48, SHELF_DEPTH + 0.03]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
            </mesh>
            <mesh position={[SHELF_WIDTH / 2 + 0.015, 0.02, 0]}>
              <boxGeometry args={[0.025, 0.48, SHELF_DEPTH + 0.03]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
            </mesh>

            {[LOWER_SHELF_Y, UPPER_SHELF_Y].map((y, index) => (
              <mesh key={index} position={[0, y, 0]}>
                <boxGeometry args={[SHELF_WIDTH, SHELF_THICKNESS, SHELF_DEPTH]} />
                <meshStandardMaterial
                  color={WOOD_SHELF}
                  emissive={glowColor}
                  emissiveIntensity={glow * 0.25}
                  roughness={0.82}
                  metalness={0.04}
                />
              </mesh>
            ))}
          </group>
        );
      }}
    </InteractiveObject>
  );
}
