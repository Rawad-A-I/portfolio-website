"use client";

import { useCursor } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Group } from "three";
import type { RoomObjectMeshProps } from "@/lib/room/types";
import { ObjectTooltip } from "../interactions/ObjectTooltip";

const UNLOCK_DURATION_MS = 650;
const METAL = "#3d3d3d";
const METAL_LIGHT = "#5a5a5a";
const METAL_DARK = "#2a2a2a";
const ALCOVE_WOOD = "#6b4f2a";
const ALCOVE_INNER = "#4a3820";

type SecuritySafeProps = RoomObjectMeshProps;

export function SecuritySafe({
  object,
  onSelect,
  isActive = false,
}: SecuritySafeProps) {
  const [hovered, setHovered] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const doorRef = useRef<Group>(null);
  const dialRef = useRef<Group>(null);
  const unlockStartRef = useRef<number | null>(null);
  const hasSelectedRef = useRef(false);

  useCursor(hovered && !unlocking);

  useEffect(() => {
    if (!isActive) {
      hasSelectedRef.current = false;
      unlockStartRef.current = null;
      queueMicrotask(() => setUnlocking(false));
    }
  }, [isActive]);

  const scale = object.scale ?? [0.55, 0.65, 0.45];
  const rotation = object.rotation ?? [0, 0, 0];
  const emissiveIntensity =
    unlocking ? 0.7 : hovered ? 0.55 : isActive ? 0.25 : 0.08;

  const handleClick = useCallback(
    (event: { stopPropagation: () => void }) => {
      event.stopPropagation();
      if (unlocking || hasSelectedRef.current) return;
      setUnlocking(true);
      unlockStartRef.current = null;
      hasSelectedRef.current = true;

      window.setTimeout(() => {
        onSelect(object.id);
        setUnlocking(false);
        unlockStartRef.current = null;
      }, UNLOCK_DURATION_MS);
    },
    [object.id, onSelect, unlocking],
  );

  useFrame((state) => {
    if (!unlocking) {
      if (doorRef.current) doorRef.current.rotation.y = 0;
      if (dialRef.current) dialRef.current.rotation.z = 0;
      return;
    }

    if (unlockStartRef.current === null) {
      unlockStartRef.current = state.clock.elapsedTime;
    }

    const elapsed = (state.clock.elapsedTime - unlockStartRef.current) * 1000;
    const progress = Math.min(elapsed / UNLOCK_DURATION_MS, 1);
    const eased = 1 - Math.pow(1 - progress, 3);

    if (doorRef.current) {
      doorRef.current.rotation.y = -eased * 0.42;
    }
    if (dialRef.current) {
      dialRef.current.rotation.z = eased * Math.PI * 2.5;
    }
  });

  const pointerProps = {
    onClick: handleClick,
    onPointerOver: (event: { stopPropagation: () => void }) => {
      event.stopPropagation();
      if (!unlocking) setHovered(true);
    },
    onPointerOut: () => setHovered(false),
  } as const;

  return (
    <group position={object.position} rotation={rotation}>
      <group scale={scale}>
        <mesh position={[0, 0.05, -0.15]} {...pointerProps}>
          <boxGeometry args={[1.35, 1.15, 0.55]} />
          <meshStandardMaterial color={ALCOVE_WOOD} roughness={0.88} />
        </mesh>
        <mesh position={[0, 0.05, -0.05]} {...pointerProps}>
          <boxGeometry args={[1.15, 0.95, 0.35]} />
          <meshStandardMaterial color={ALCOVE_INNER} roughness={0.95} />
        </mesh>

        <mesh position={[0, -0.42, 0.08]} {...pointerProps}>
          <boxGeometry args={[0.85, 0.08, 0.55]} />
          <meshStandardMaterial color={METAL_DARK} metalness={0.6} roughness={0.45} />
        </mesh>

        <mesh position={[0, 0, 0.02]} {...pointerProps}>
          <boxGeometry args={[0.72, 0.78, 0.62]} />
          <meshStandardMaterial
            color={METAL}
            metalness={0.75}
            roughness={0.35}
            emissive={object.glowColor}
            emissiveIntensity={emissiveIntensity * 0.15}
          />
        </mesh>

        <group ref={doorRef} position={[-0.34, 0, 0.34]}>
          <mesh position={[0.34, 0, 0]} {...pointerProps}>
            <boxGeometry args={[0.68, 0.74, 0.06]} />
            <meshStandardMaterial
              color={METAL_LIGHT}
              metalness={0.8}
              roughness={0.3}
              emissive={object.glowColor}
              emissiveIntensity={emissiveIntensity}
            />
          </mesh>

          <group ref={dialRef} position={[0.34, 0.08, 0.04]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} {...pointerProps}>
              <cylinderGeometry args={[0.09, 0.09, 0.03, 16]} />
              <meshStandardMaterial color="#8a8a8a" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]} {...pointerProps}>
              <cylinderGeometry args={[0.025, 0.025, 0.04, 8]} />
              <meshStandardMaterial color="#c9a227" metalness={0.85} roughness={0.25} />
            </mesh>
          </group>

          <mesh position={[0.34, -0.22, 0.05]} {...pointerProps}>
            <boxGeometry args={[0.12, 0.04, 0.04]} />
            <meshStandardMaterial color="#7a7a7a" metalness={0.7} roughness={0.35} />
          </mesh>
        </group>
      </group>

      {hovered && !unlocking ? (
        <ObjectTooltip label={object.label} tagline={object.tagline} />
      ) : null}
    </group>
  );
}
