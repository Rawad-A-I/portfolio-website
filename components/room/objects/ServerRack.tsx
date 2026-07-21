"use client";

import type { RoomObjectMeshProps } from "@/lib/room/types";
import { InteractiveObject } from "../interactions/InteractiveObject";

const FRAME = "#1a1d24";
const SERVER_BODY = "#2a2d35";
const VENT = "#0f1117";
const GLOW = "#6c8cff";
const LED_GREEN = "#3dff7a";
const LED_AMBER = "#ffb347";

const RACK_WIDTH = 0.28;
const RACK_HEIGHT = 0.95;
const RACK_DEPTH = 0.32;
const UNIT_COUNT = 4;

export function ServerRack({ object, onSelect, isActive }: RoomObjectMeshProps) {
  return (
    <InteractiveObject
      object={object}
      onSelect={onSelect}
      isActive={isActive}
    >
      {({ hovered, isActive: active }) => {
        const glow = hovered ? 0.55 : active ? 0.28 : 0.12;
        const unitHeight = (RACK_HEIGHT - 0.08) / UNIT_COUNT;

        return (
          <group position={[0, RACK_HEIGHT / 2, 0]}>
            {(
              [
                [-RACK_WIDTH / 2, 0, -RACK_DEPTH / 2],
                [RACK_WIDTH / 2, 0, -RACK_DEPTH / 2],
                [-RACK_WIDTH / 2, 0, RACK_DEPTH / 2],
                [RACK_WIDTH / 2, 0, RACK_DEPTH / 2],
              ] as const
            ).map((position) => (
              <mesh key={position.join("-")} position={[...position]}>
                <boxGeometry args={[0.02, RACK_HEIGHT, 0.02]} />
                <meshStandardMaterial color={FRAME} roughness={0.45} metalness={0.55} />
              </mesh>
            ))}

            {Array.from({ length: UNIT_COUNT + 1 }, (_, index) => {
              const y = -RACK_HEIGHT / 2 + index * unitHeight;
              return (
                <mesh key={`rail-${index}`} position={[0, y, 0]}>
                  <boxGeometry args={[RACK_WIDTH, 0.012, RACK_DEPTH]} />
                  <meshStandardMaterial color={FRAME} roughness={0.5} metalness={0.5} />
                </mesh>
              );
            })}

            {Array.from({ length: UNIT_COUNT }, (_, index) => {
              const y = -RACK_HEIGHT / 2 + unitHeight * (index + 0.5);
              const ledColors = [LED_GREEN, GLOW, LED_AMBER, LED_GREEN];
              const ledColor = ledColors[index % ledColors.length];

              return (
                <group key={`unit-${index}`} position={[0, y, 0]}>
                  <mesh>
                    <boxGeometry
                      args={[RACK_WIDTH - 0.04, unitHeight - 0.03, RACK_DEPTH - 0.04]}
                    />
                    <meshStandardMaterial
                      color={SERVER_BODY}
                      roughness={0.55}
                      metalness={0.25}
                    />
                  </mesh>

                  <mesh position={[0, 0, RACK_DEPTH / 2 - 0.02]}>
                    <boxGeometry
                      args={[RACK_WIDTH - 0.06, unitHeight - 0.06, 0.008]}
                    />
                    <meshStandardMaterial color={VENT} roughness={0.8} metalness={0.1} />
                  </mesh>

                  {(
                    [
                      [-0.08, 0.02, RACK_DEPTH / 2 - 0.01],
                      [-0.04, 0.02, RACK_DEPTH / 2 - 0.01],
                      [0, 0.02, RACK_DEPTH / 2 - 0.01],
                    ] as const
                  ).map((position, ledIndex) => (
                    <mesh key={ledIndex} position={[...position]}>
                      <sphereGeometry args={[0.006, 8, 8]} />
                      <meshStandardMaterial
                        color={ledIndex === 1 ? GLOW : ledColor}
                        emissive={ledIndex === 1 ? GLOW : ledColor}
                        emissiveIntensity={glow * (ledIndex === 0 ? 1.2 : 0.9)}
                        roughness={0.3}
                        metalness={0.2}
                      />
                    </mesh>
                  ))}
                </group>
              );
            })}

            <mesh position={[0, RACK_HEIGHT / 2 + 0.02, 0]}>
              <boxGeometry args={[RACK_WIDTH + 0.02, 0.02, RACK_DEPTH + 0.02]} />
              <meshStandardMaterial
                color={FRAME}
                emissive={GLOW}
                emissiveIntensity={glow * 0.35}
                roughness={0.45}
                metalness={0.5}
              />
            </mesh>
          </group>
        );
      }}
    </InteractiveObject>
  );
}
