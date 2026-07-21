"use client";

import { Text, useCursor } from "@react-three/drei";
import { useState } from "react";
import { DOCUMENTS } from "@/lib/content/documents";
import type { RoomObjectMeshProps } from "@/lib/room/types";
import { ObjectTooltip } from "../interactions/ObjectTooltip";

const METAL_BODY = "#8a9098";
const METAL_DARK = "#5c636b";
const DRAWER_FACE = "#9aa0a8";
const LABEL_TAB = "#d4c4a8";
const CABINET_WIDTH = 0.55;
const CABINET_HEIGHT = 1.15;
const CABINET_DEPTH = 0.5;
const DRAWER_GAP = 0.025;

export function FilingCabinet({
  object,
  onSelect,
  isActive = false,
}: RoomObjectMeshProps) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  const rotation = object.rotation ?? [0, 0, 0];
  const emissiveIntensity = hovered ? 0.5 : isActive ? 0.22 : 0;
  const glowColor = object.glowColor;
  const scale = object.scale ?? [1, 1, 1];
  const drawerCount = Math.min(DOCUMENTS.items.length, 4);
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
          <boxGeometry args={[CABINET_WIDTH + 0.08, CABINET_HEIGHT + 0.04, 0.12]} />
          <meshBasicMaterial transparent opacity={0.001} depthWrite={false} />
        </mesh>

        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[CABINET_WIDTH, CABINET_HEIGHT, CABINET_DEPTH]} />
          <meshStandardMaterial
            color={hovered || isActive ? glowColor : METAL_BODY}
            emissive={glowColor}
            emissiveIntensity={emissiveIntensity * 0.3}
            roughness={0.55}
            metalness={0.35}
          />
        </mesh>

        {Array.from({ length: drawerCount }, (_, index) => {
          const doc = DOCUMENTS.items[index];
          const y =
            -CABINET_HEIGHT / 2 +
            DRAWER_GAP +
            drawerHeight / 2 +
            index * (drawerHeight + DRAWER_GAP);

          return (
            <group key={doc?.id ?? index} position={[0, y, CABINET_DEPTH / 2 + 0.012]} {...pointerProps}>
              <mesh>
                <boxGeometry args={[CABINET_WIDTH - 0.06, drawerHeight - 0.01, 0.035]} />
                <meshStandardMaterial
                  color={DRAWER_FACE}
                  emissive={glowColor}
                  emissiveIntensity={emissiveIntensity * 0.18}
                  roughness={0.48}
                  metalness={0.42}
                />
              </mesh>

              <mesh position={[CABINET_WIDTH * 0.22, drawerHeight * 0.15, 0.022]}>
                <boxGeometry args={[0.12, 0.06, 0.01]} />
                <meshStandardMaterial color={LABEL_TAB} roughness={0.9} />
              </mesh>

              {doc ? (
                <Text
                  position={[CABINET_WIDTH * 0.22, drawerHeight * 0.15, 0.028]}
                  fontSize={0.032}
                  color="#2e1f10"
                  anchorX="center"
                  anchorY="middle"
                  maxWidth={0.1}
                >
                  {doc.title}
                </Text>
              ) : null}

              <mesh position={[0, -drawerHeight * 0.22, 0.024]}>
                <boxGeometry args={[0.18, 0.022, 0.01]} />
                <meshStandardMaterial color={METAL_DARK} metalness={0.55} roughness={0.4} />
              </mesh>
            </group>
          );
        })}

        <mesh position={[0, CABINET_HEIGHT / 2 + 0.02, 0]}>
          <boxGeometry args={[CABINET_WIDTH + 0.02, 0.04, CABINET_DEPTH + 0.02]} />
          <meshStandardMaterial color={METAL_DARK} metalness={0.4} roughness={0.5} />
        </mesh>
      </group>

      {hovered ? (
        <ObjectTooltip label={object.label} tagline={object.tagline} />
      ) : null}
    </group>
  );
}
