"use client";

import { useCursor } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useEffect, useState } from "react";
import type { RoomObjectDefinition, RoomObjectId } from "@/lib/room/types";
import { ObjectTooltip } from "./ObjectTooltip";

type InteractiveObjectProps = {
  object: RoomObjectDefinition;
  onSelect: (id: RoomObjectId) => void;
  isActive?: boolean;
  children?: (state: { hovered: boolean; isActive: boolean }) => React.ReactNode;
};

export function InteractiveObject({
  object,
  onSelect,
  isActive = false,
  children,
}: InteractiveObjectProps) {
  const [hovered, setHovered] = useState(false);
  const invalidate = useThree((state) => state.invalidate);
  useCursor(hovered);

  useEffect(() => {
    invalidate();
  }, [hovered, isActive, invalidate]);

  const scale = object.scale ?? [1, 1, 1];
  const hitBox = object.hitBox ?? [1, 1, 1];
  const rotation = object.rotation ?? [0, 0, 0];
  const emissiveIntensity = hovered ? 0.55 : isActive ? 0.25 : 0;

  const handleClick = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
    onSelect(object.id);
  };

  const handlePointerOver = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
    setHovered(true);
  };

  return (
    <group position={object.position} rotation={rotation}>
      <group scale={scale}>
        {children ? (
          children({ hovered, isActive })
        ) : (
          <mesh
            onClick={handleClick}
            onPointerOver={handlePointerOver}
            onPointerOut={() => setHovered(false)}
          >
            <boxGeometry args={hitBox} />
            <meshStandardMaterial
              color={hovered || isActive ? object.glowColor : "#9a8568"}
              emissive={object.glowColor}
              emissiveIntensity={emissiveIntensity}
              roughness={0.65}
              metalness={0.08}
            />
          </mesh>
        )}
        {children ? (
          <mesh
            visible={false}
            onClick={handleClick}
            onPointerOver={handlePointerOver}
            onPointerOut={() => setHovered(false)}
          >
            <boxGeometry args={hitBox} />
          </mesh>
        ) : null}
      </group>
      {hovered ? (
        <ObjectTooltip label={object.label} tagline={object.tagline} />
      ) : null}
    </group>
  );
}
