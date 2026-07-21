"use client";

import { useCursor } from "@react-three/drei";
import { useState } from "react";
import {
  TIMELINE_WALL_HEIGHT,
  TIMELINE_WALL_WIDTH,
} from "@/lib/room/dimensions";
import type { RoomObjectDefinition, RoomObjectId } from "@/lib/room/types";
import { ObjectTooltip } from "../interactions/ObjectTooltip";

const FRAME_WOOD = "#6b4f2a";
const FRAME_GOLD = "#d4a853";
const MAT_CREAM = "#e8dcc8";
const BACKING = "#4a3820";

const COLS = 3;
const ROWS = 2;
const WALL_WIDTH = TIMELINE_WALL_WIDTH;
const WALL_HEIGHT = TIMELINE_WALL_HEIGHT;
const WALL_DEPTH = 0.08;
const FRAME_GAP = 0.12;
const FRAME_BORDER = 0.06;

const PHOTO_TONES = ["#8b7355", "#6c5c48", "#a08060", "#5a6b7a", "#7a6b5a", "#4a5c6b"];

type TimelineWallProps = {
  object: RoomObjectDefinition;
  onSelect: (id: RoomObjectId) => void;
  isActive?: boolean;
};

export function TimelineWall({
  object,
  onSelect,
  isActive = false,
}: TimelineWallProps) {
  const [hovered, setHovered] = useState(false);
  useCursor(hovered);

  const rotation = object.rotation ?? [0, 0, 0];
  const glowColor = object.glowColor;
  const emissiveIntensity = hovered ? 0.55 : isActive ? 0.25 : 0;

  const frameWidth =
    (WALL_WIDTH - FRAME_GAP * (COLS + 1)) / COLS;
  const frameHeight =
    (WALL_HEIGHT - FRAME_GAP * (ROWS + 1)) / ROWS;

  return (
    <group position={object.position} rotation={rotation}>
      <mesh
        visible={false}
        onClick={(event) => {
          event.stopPropagation();
          onSelect(object.id);
        }}
        onPointerOver={(event) => {
          event.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[WALL_WIDTH + 0.2, WALL_HEIGHT + 0.2, 0.35]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      <mesh position={[0, 0, -WALL_DEPTH / 2]}>
        <boxGeometry args={[WALL_WIDTH + 0.14, WALL_HEIGHT + 0.14, WALL_DEPTH]} />
        <meshStandardMaterial
          color={FRAME_WOOD}
          emissive={glowColor}
          emissiveIntensity={emissiveIntensity * 0.2}
          roughness={0.88}
        />
      </mesh>

      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[WALL_WIDTH, WALL_HEIGHT, WALL_DEPTH * 0.6]} />
        <meshStandardMaterial
          color={BACKING}
          emissive={glowColor}
          emissiveIntensity={emissiveIntensity * 0.12}
          roughness={0.92}
        />
      </mesh>

      {Array.from({ length: ROWS * COLS }, (_, index) => {
        const col = index % COLS;
        const row = Math.floor(index / COLS);
        const x =
          -WALL_WIDTH / 2 +
          FRAME_GAP +
          frameWidth / 2 +
          col * (frameWidth + FRAME_GAP);
        const y =
          WALL_HEIGHT / 2 -
          FRAME_GAP -
          frameHeight / 2 -
          row * (frameHeight + FRAME_GAP);

        return (
          <group key={index} position={[x, y, WALL_DEPTH * 0.35]}>
            <mesh>
              <boxGeometry
                args={[frameWidth, frameHeight, 0.035]}
              />
              <meshStandardMaterial
                color={hovered || isActive ? glowColor : FRAME_GOLD}
                emissive={glowColor}
                emissiveIntensity={emissiveIntensity * 0.35}
                roughness={0.55}
                metalness={0.15}
              />
            </mesh>

            <mesh position={[0, 0, 0.02]}>
              <boxGeometry
                args={[
                  frameWidth - FRAME_BORDER,
                  frameHeight - FRAME_BORDER,
                  0.02,
                ]}
              />
              <meshStandardMaterial color={MAT_CREAM} roughness={0.95} />
            </mesh>

            <mesh position={[0, 0, 0.032]}>
              <boxGeometry
                args={[
                  frameWidth - FRAME_BORDER * 2.2,
                  frameHeight - FRAME_BORDER * 2.2,
                  0.01,
                ]}
              />
              <meshStandardMaterial
                color={PHOTO_TONES[index % PHOTO_TONES.length]}
                emissive={glowColor}
                emissiveIntensity={emissiveIntensity * 0.15}
                roughness={0.75}
              />
            </mesh>
          </group>
        );
      })}

      {hovered ? (
        <ObjectTooltip label={object.label} tagline={object.tagline} />
      ) : null}
    </group>
  );
}
