"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { DOOR_HEIGHT, DOOR_WIDTH } from "@/lib/room/dimensions";
import type { RoomObjectMeshProps } from "@/lib/room/types";
import { InteractiveObject } from "../interactions/InteractiveObject";
import {
  DOOR_WOOD_TILE_M,
  useDoorBrassTextures,
  useDoorWoodTextures,
} from "../materials/useDoorTextures";

/** Interior door depth — thick enough to read under room lighting. */
const THICKNESS = 0.1;
const STILE_W = 0.095;
const RAIL_H = 0.11;
const MID_RAIL_H = 0.09;
const PANEL_RECESS = 0.02;
const BEVEL_W = 0.022;
const BEVEL_DEPTH = 0.012;

/** Warm oak tint over the PBR albedo (cozy room, not cool cyborg steel). */
const WOOD_TINT = "#fff1de";
const PANEL_TINT = "#f3e0c4";

function boxWithUv2(w: number, h: number, d: number) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.setAttribute("uv2", g.attributes.uv!.clone());
  return g;
}

function WoodMat({
  maps,
  tint,
  roughness = 0.72,
  emissive,
  emissiveIntensity = 0,
}: {
  maps: ReturnType<typeof useDoorWoodTextures>;
  tint: string;
  roughness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  return (
    <meshStandardMaterial
      map={maps.map}
      normalMap={maps.normalMap}
      roughnessMap={maps.roughnessMap}
      aoMap={maps.aoMap}
      aoMapIntensity={0.85}
      color={tint}
      roughness={roughness}
      metalness={0.02}
      envMapIntensity={0.35}
      emissive={emissive ?? "#000000"}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

function BrassMat({
  maps,
  glow,
  emissiveIntensity,
}: {
  maps: ReturnType<typeof useDoorBrassTextures>;
  glow: boolean;
  emissiveIntensity: number;
}) {
  return (
    <meshStandardMaterial
      map={maps.map}
      normalMap={maps.normalMap}
      roughnessMap={maps.roughnessMap}
      metalnessMap={maps.metalnessMap}
      color="#f0d090"
      roughness={0.28}
      metalness={1}
      envMapIntensity={0.9}
      emissive={glow ? "#d4a853" : "#3a2a10"}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

function DoorMesh({
  hovered,
  active,
}: {
  hovered: boolean;
  active: boolean;
}) {
  const glow = hovered || active;
  const emissiveIntensity = hovered ? 0.22 : active ? 0.1 : 0;

  const innerW = DOOR_WIDTH - STILE_W * 2;
  const upperPanelH =
    (DOOR_HEIGHT - RAIL_H * 2 - MID_RAIL_H) * 0.52;
  const lowerPanelH =
    DOOR_HEIGHT - RAIL_H * 2 - MID_RAIL_H - upperPanelH;

  const woodFrame = useDoorWoodTextures(
    DOOR_WIDTH / DOOR_WOOD_TILE_M,
    DOOR_HEIGHT / DOOR_WOOD_TILE_M,
  );
  const woodPanel = useDoorWoodTextures(
    innerW / DOOR_WOOD_TILE_M,
    Math.max(upperPanelH, lowerPanelH) / DOOR_WOOD_TILE_M,
  );
  const brass = useDoorBrassTextures(2);

  const geos = useMemo(() => {
    const core = boxWithUv2(DOOR_WIDTH * 0.98, DOOR_HEIGHT * 0.98, THICKNESS * 0.55);
    const stile = boxWithUv2(STILE_W, DOOR_HEIGHT, THICKNESS);
    const rail = boxWithUv2(innerW, RAIL_H, THICKNESS);
    const midRail = boxWithUv2(innerW, MID_RAIL_H, THICKNESS);
    const upperPanel = boxWithUv2(
      innerW - BEVEL_W * 2,
      upperPanelH - BEVEL_W * 2,
      THICKNESS - PANEL_RECESS * 2,
    );
    const lowerPanel = boxWithUv2(
      innerW - BEVEL_W * 2,
      lowerPanelH - BEVEL_W * 2,
      THICKNESS - PANEL_RECESS * 2,
    );
    const bevelH = boxWithUv2(innerW, BEVEL_W, THICKNESS - BEVEL_DEPTH);
    const bevelV = boxWithUv2(BEVEL_W, upperPanelH, THICKNESS - BEVEL_DEPTH);
    const bevelVLower = boxWithUv2(BEVEL_W, lowerPanelH, THICKNESS - BEVEL_DEPTH);
    return {
      core,
      stile,
      rail,
      midRail,
      upperPanel,
      lowerPanel,
      bevelH,
      bevelV,
      bevelVLower,
    };
  }, [innerW, lowerPanelH, upperPanelH]);

  const midY =
    -DOOR_HEIGHT / 2 +
    RAIL_H +
    lowerPanelH +
    MID_RAIL_H / 2;
  const upperCenterY =
    DOOR_HEIGHT / 2 - RAIL_H - upperPanelH / 2;
  const lowerCenterY =
    -DOOR_HEIGHT / 2 + RAIL_H + lowerPanelH / 2;

  const knobX = DOOR_WIDTH * 0.5 - STILE_W * 0.55;
  const knobY = 0.05;
  const frontZ = THICKNESS * 0.5;

  const hingeXs = -DOOR_WIDTH * 0.5 + 0.012;
  const hingeYs = [
    DOOR_HEIGHT * 0.32,
    0,
    -DOOR_HEIGHT * 0.32,
  ];

  return (
    <group>
      {/* Core filler behind frame */}
      <mesh position={[0, 0, -PANEL_RECESS * 0.25]} geometry={geos.core} castShadow receiveShadow>
        <WoodMat maps={woodFrame} tint={WOOD_TINT} roughness={0.8} />
      </mesh>

      {/* Stiles */}
      <mesh
        position={[-DOOR_WIDTH / 2 + STILE_W / 2, 0, 0]}
        geometry={geos.stile}
        castShadow
        receiveShadow
      >
        <WoodMat
          maps={woodFrame}
          tint={WOOD_TINT}
          emissive={glow ? "#d4a853" : undefined}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>
      <mesh
        position={[DOOR_WIDTH / 2 - STILE_W / 2, 0, 0]}
        geometry={geos.stile}
        castShadow
        receiveShadow
      >
        <WoodMat
          maps={woodFrame}
          tint={WOOD_TINT}
          emissive={glow ? "#d4a853" : undefined}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>

      {/* Rails */}
      <mesh
        position={[0, DOOR_HEIGHT / 2 - RAIL_H / 2, 0]}
        geometry={geos.rail}
        castShadow
        receiveShadow
      >
        <WoodMat maps={woodFrame} tint={WOOD_TINT} />
      </mesh>
      <mesh
        position={[0, -DOOR_HEIGHT / 2 + RAIL_H / 2, 0]}
        geometry={geos.rail}
        castShadow
        receiveShadow
      >
        <WoodMat maps={woodFrame} tint={WOOD_TINT} />
      </mesh>
      <mesh position={[0, midY, 0]} geometry={geos.midRail} castShadow receiveShadow>
        <WoodMat maps={woodFrame} tint={WOOD_TINT} />
      </mesh>

      {/* Recessed panels */}
      <mesh
        position={[0, upperCenterY, -PANEL_RECESS * 0.35]}
        geometry={geos.upperPanel}
        castShadow
        receiveShadow
      >
        <WoodMat maps={woodPanel} tint={PANEL_TINT} roughness={0.78} />
      </mesh>
      <mesh
        position={[0, lowerCenterY, -PANEL_RECESS * 0.35]}
        geometry={geos.lowerPanel}
        castShadow
        receiveShadow
      >
        <WoodMat maps={woodPanel} tint={PANEL_TINT} roughness={0.78} />
      </mesh>

      {/* Panel bevel frames (raised lip around recesses) */}
      {(
        [
          [0, upperCenterY + upperPanelH / 2 - BEVEL_W / 2, geos.bevelH],
          [0, upperCenterY - upperPanelH / 2 + BEVEL_W / 2, geos.bevelH],
          [-innerW / 2 + BEVEL_W / 2, upperCenterY, geos.bevelV],
          [innerW / 2 - BEVEL_W / 2, upperCenterY, geos.bevelV],
          [0, lowerCenterY + lowerPanelH / 2 - BEVEL_W / 2, geos.bevelH],
          [0, lowerCenterY - lowerPanelH / 2 + BEVEL_W / 2, geos.bevelH],
          [-innerW / 2 + BEVEL_W / 2, lowerCenterY, geos.bevelVLower],
          [innerW / 2 - BEVEL_W / 2, lowerCenterY, geos.bevelVLower],
        ] as const
      ).map(([x, y, geo], i) => (
        <mesh key={i} position={[x, y, 0]} geometry={geo} castShadow receiveShadow>
          <WoodMat maps={woodFrame} tint={WOOD_TINT} roughness={0.7} />
        </mesh>
      ))}

      {/* Hinge barrels + leaves (hinge edge = −X) */}
      {hingeYs.map((y, i) => (
        <group key={`hinge-${i}`} position={[hingeXs, y, 0]}>
          <mesh rotation={[0, 0, Math.PI / 2]}>
            <cylinderGeometry args={[0.014, 0.014, 0.09, 12]} />
            <BrassMat maps={brass} glow={glow} emissiveIntensity={glow ? 0.15 : 0.04} />
          </mesh>
          <mesh position={[0.028, 0, frontZ * 0.15]}>
            <boxGeometry args={[0.045, 0.07, 0.008]} />
            <BrassMat maps={brass} glow={false} emissiveIntensity={0.03} />
          </mesh>
        </group>
      ))}

      {/* Doorknob assembly */}
      <group position={[knobX, knobY, frontZ]}>
        <mesh position={[0, 0, 0.004]}>
          <boxGeometry args={[0.07, 0.12, 0.008]} />
          <BrassMat maps={brass} glow={glow} emissiveIntensity={glow ? 0.2 : 0.05} />
        </mesh>
        <mesh position={[0, 0, 0.028]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.012, 0.014, 0.045, 12]} />
          <BrassMat maps={brass} glow={glow} emissiveIntensity={glow ? 0.25 : 0.06} />
        </mesh>
        <mesh position={[0, 0, 0.055]}>
          <sphereGeometry args={[0.032, 20, 16]} />
          <BrassMat maps={brass} glow={glow} emissiveIntensity={glow ? 0.3 : 0.08} />
        </mesh>
        <mesh position={[0, 0, 0.055]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.038, 0.008, 10, 20]} />
          <BrassMat maps={brass} glow={glow} emissiveIntensity={glow ? 0.22 : 0.05} />
        </mesh>
      </group>
    </group>
  );
}

export function Door({ object, onSelect, isActive }: RoomObjectMeshProps) {
  return (
    <InteractiveObject
      object={object}
      onSelect={onSelect}
      isActive={isActive}
    >
      {({ hovered, isActive: active }) => (
        <DoorMesh hovered={hovered} active={active} />
      )}
    </InteractiveObject>
  );
}
