"use client";

import type { RoomObjectMeshProps } from "@/lib/room/types";
import { InteractiveObject } from "../interactions/InteractiveObject";

const WOOD = "#8b6914";
const WOOD_DARK = "#6b4f2a";
const LAPTOP_BODY = "#2a2d35";
const SCREEN_GLOW = "#6c8cff";
const PCB_GREEN = "#1a5c3a";
const TRACE_GOLD = "#c9a227";
const BLUEPRINT = "#a8c8e8";

/** Uniform footprint/prop scale vs original (0.92×0.52 table). */
const S = 1.5;

export function Workbench({ object, onSelect, isActive }: RoomObjectMeshProps) {
  return (
    <InteractiveObject
      object={object}
      onSelect={onSelect}
      isActive={isActive}
    >
      {({ hovered, isActive: active }) => {
        const glow = hovered ? 0.45 : active ? 0.2 : 0.08;

        return (
          <group>
            <mesh position={[0, 0.38 * S, 0]}>
              <boxGeometry args={[0.92 * S, 0.06 * S, 0.52 * S]} />
              <meshStandardMaterial color={WOOD} roughness={0.82} metalness={0.04} />
            </mesh>

            {(
              [
                [-0.38 * S, 0.18 * S, -0.2 * S],
                [0.38 * S, 0.18 * S, -0.2 * S],
                [-0.38 * S, 0.18 * S, 0.2 * S],
                [0.38 * S, 0.18 * S, 0.2 * S],
              ] as const
            ).map((position) => (
              <mesh key={position.join("-")} position={[...position]}>
                <boxGeometry args={[0.05 * S, 0.36 * S, 0.05 * S]} />
                <meshStandardMaterial color={WOOD_DARK} roughness={0.9} />
              </mesh>
            ))}

            <group position={[-0.12 * S, 0.44 * S, -0.02 * S]}>
              <mesh position={[0, 0.01 * S, 0]}>
                <boxGeometry args={[0.34 * S, 0.025 * S, 0.24 * S]} />
                <meshStandardMaterial color={LAPTOP_BODY} roughness={0.55} metalness={0.2} />
              </mesh>
              <mesh position={[0, 0.09 * S, -0.1 * S]} rotation={[-0.55, 0, 0]}>
                <boxGeometry args={[0.34 * S, 0.22 * S, 0.015 * S]} />
                <meshStandardMaterial
                  color="#0f1117"
                  emissive={SCREEN_GLOW}
                  emissiveIntensity={glow}
                  roughness={0.35}
                  metalness={0.15}
                />
              </mesh>
            </group>

            <group position={[0.22 * S, 0.43 * S, 0.08 * S]}>
              <mesh>
                <boxGeometry args={[0.16 * S, 0.012 * S, 0.12 * S]} />
                <meshStandardMaterial color={PCB_GREEN} roughness={0.7} metalness={0.1} />
              </mesh>
              <mesh position={[-0.04 * S, 0.008 * S, 0]}>
                <boxGeometry args={[0.06 * S, 0.004 * S, 0.008 * S]} />
                <meshStandardMaterial
                  color={TRACE_GOLD}
                  emissive={SCREEN_GLOW}
                  emissiveIntensity={glow * 0.6}
                  metalness={0.4}
                />
              </mesh>
              <mesh position={[0.04 * S, 0.008 * S, -0.02 * S]}>
                <boxGeometry args={[0.04 * S, 0.004 * S, 0.04 * S]} />
                <meshStandardMaterial color="#1e1e1e" roughness={0.5} metalness={0.3} />
              </mesh>
            </group>

            <group position={[-0.28 * S, 0.44 * S, 0.14 * S]} rotation={[0, 0.6, 0.15]}>
              <mesh rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.045 * S, 0.045 * S, 0.22 * S, 12]} />
                <meshStandardMaterial color={BLUEPRINT} roughness={0.85} />
              </mesh>
              <mesh position={[0.1 * S, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
                <cylinderGeometry args={[0.038 * S, 0.038 * S, 0.08 * S, 12]} />
                <meshStandardMaterial
                  color="#d4e8f8"
                  emissive={SCREEN_GLOW}
                  emissiveIntensity={glow * 0.35}
                  roughness={0.75}
                />
              </mesh>
            </group>
          </group>
        );
      }}
    </InteractiveObject>
  );
}
