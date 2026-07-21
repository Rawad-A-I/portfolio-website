"use client";

import { Text, useCursor } from "@react-three/drei";
import { useState } from "react";
import { SKILL_DRAWERS } from "@/lib/content/skills";
import type { RoomObjectMeshProps } from "@/lib/room/types";
import { ObjectTooltip } from "../interactions/ObjectTooltip";

const WOOD_BODY = "#7a5c2e";
const WOOD_DRAWER = "#8b6914";
const WOOD_DARK = "#5c4520";
const BRASS = "#c9a227";
const LABEL_PLATE = "#d4c4a8";
const CABINET_WIDTH = 0.9;
const CABINET_HEIGHT = 1.05;
const CABINET_DEPTH = 0.45;
const DRAWER_GAP = 0.02;

export function ToolCabinet({
  object,
  onSelect,
  isActive = false,
}: RoomObjectMeshProps) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  const rotation = object.rotation ?? [0, 0, 0];
  const emissiveIntensity = hovered ? 0.55 : isActive ? 0.25 : 0;
  const glowColor = object.glowColor;
  const scale = object.scale ?? [1, 1, 1];
  const drawerCount = SKILL_DRAWERS.length;
  const drawerHeight =
    (CABINET_HEIGHT - DRAWER_GAP * (drawerCount + 1)) / drawerCount;

  const pointerProps = {
    onClick: (event: { stopPropagation: () => void }) => {
      event.stopPropagation();
      onSelect(object.id);
    },
    onPointerOver: (event: { stopPropagation: () => void }) => {
      event.stopPropagation();
      setHovered(true);
    },
    onPointerOut: () => setHovered(false),
  } as const;

  return (
    <group position={object.position} rotation={rotation}>
      <group scale={scale}>
        <mesh position={[0, 0, CABINET_DEPTH / 2 + 0.06]} {...pointerProps}>
          <boxGeometry args={[CABINET_WIDTH + 0.1, CABINET_HEIGHT + 0.05, 0.12]} />
          <meshBasicMaterial transparent opacity={0.001} depthWrite={false} />
        </mesh>

        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[CABINET_WIDTH, CABINET_HEIGHT, CABINET_DEPTH]} />
          <meshStandardMaterial
            color={hovered || isActive ? glowColor : WOOD_BODY}
            emissive={glowColor}
            emissiveIntensity={emissiveIntensity * 0.35}
            roughness={0.82}
            metalness={0.04}
          />
        </mesh>

        <mesh position={[0, CABINET_HEIGHT / 2 - 0.02, CABINET_DEPTH / 2 + 0.01]}>
          <boxGeometry args={[CABINET_WIDTH + 0.04, 0.06, 0.03]} />
          <meshStandardMaterial color={WOOD_DARK} roughness={0.9} />
        </mesh>

        {SKILL_DRAWERS.map((drawer, index) => {
          const y =
            -CABINET_HEIGHT / 2 +
            DRAWER_GAP +
            drawerHeight / 2 +
            index * (drawerHeight + DRAWER_GAP);

          return (
            <group key={drawer.id} position={[0, y, CABINET_DEPTH / 2 + 0.015]} {...pointerProps}>
              <mesh>
                <boxGeometry args={[CABINET_WIDTH - 0.08, drawerHeight - 0.01, 0.04]} />
                <meshStandardMaterial
                  color={WOOD_DRAWER}
                  emissive={glowColor}
                  emissiveIntensity={emissiveIntensity * 0.2}
                  roughness={0.78}
                  metalness={0.06}
                />
              </mesh>

              <mesh position={[0, 0, 0.025]}>
                <boxGeometry args={[0.42, 0.1, 0.008]} />
                <meshStandardMaterial color={LABEL_PLATE} roughness={0.95} />
              </mesh>

              <Text
                position={[0, 0, 0.032]}
                fontSize={0.045}
                color="#2e1f10"
                anchorX="center"
                anchorY="middle"
                maxWidth={0.38}
              >
                {drawer.label}
              </Text>

              <mesh position={[0, -drawerHeight * 0.28, 0.028]}>
                <boxGeometry args={[0.14, 0.025, 0.012]} />
                <meshStandardMaterial color={BRASS} metalness={0.65} roughness={0.35} />
              </mesh>
            </group>
          );
        })}

        <mesh position={[-CABINET_WIDTH / 2 - 0.02, 0, 0]}>
          <boxGeometry args={[0.04, CABINET_HEIGHT, CABINET_DEPTH]} />
          <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
        </mesh>
        <mesh position={[CABINET_WIDTH / 2 + 0.02, 0, 0]}>
          <boxGeometry args={[0.04, CABINET_HEIGHT, CABINET_DEPTH]} />
          <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
        </mesh>
      </group>

      {hovered ? (
        <ObjectTooltip label={object.label} tagline={object.tagline} />
      ) : null}
    </group>
  );
}
