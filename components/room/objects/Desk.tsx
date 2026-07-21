"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { DESK_TOP_D, DESK_TOP_W } from "@/lib/room/dimensions";
import type { RoomObjectMeshProps } from "@/lib/room/types";
import { InteractiveObject } from "../interactions/InteractiveObject";
import {
  DESK_WOOD_TILE_M,
  useDeskWoodTextures,
} from "../materials/useDeskTextures";

/** Warm oak tint over PBR albedo — cozy study, not cold grey. */
const WOOD_TINT = "#fff0dc";
const WOOD_EDGE_TINT = "#f0dcc0";
const WOOD_LEG_TINT = "#e8d4b0";

const DESK_TOP_Y = 0.76;
const TOP_THICK = 0.055;
const LIP_OVER = 0.012;
const APRON_H = 0.09;
const APRON_T = 0.04;
const LEG = 0.065;
const LEG_TAPER = 0.052;

function WoodMat({
  maps,
  tint,
  roughness = 0.7,
  emissive,
  emissiveIntensity = 0,
}: {
  maps: ReturnType<typeof useDeskWoodTextures>;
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
      color={tint}
      roughness={roughness}
      metalness={0}
      envMapIntensity={0.4}
      emissive={emissive ?? "#000000"}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

function PlasticMat({
  color,
  roughness = 0.45,
  metalness = 0.08,
  emissive,
  emissiveIntensity = 0,
}: {
  color: string;
  roughness?: number;
  metalness?: number;
  emissive?: string;
  emissiveIntensity?: number;
}) {
  return (
    <meshStandardMaterial
      color={color}
      roughness={roughness}
      metalness={metalness}
      envMapIntensity={0.5}
      emissive={emissive ?? "#000000"}
      emissiveIntensity={emissiveIntensity}
    />
  );
}

function Monitor({ y }: { y: number }) {
  return (
    <group position={[0.18, y, -0.28]}>
      {/* Base plate */}
      <mesh position={[0, 0.012, 0.06]} castShadow receiveShadow>
        <boxGeometry args={[0.22, 0.014, 0.16]} />
        <PlasticMat color="#2c2c2e" roughness={0.35} metalness={0.35} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 0.11, 0.02]} castShadow>
        <boxGeometry args={[0.035, 0.18, 0.028]} />
        <PlasticMat color="#333336" roughness={0.4} metalness={0.25} />
      </mesh>
      {/* Hinge / yoke */}
      <mesh position={[0, 0.2, 0.005]} castShadow>
        <boxGeometry args={[0.12, 0.028, 0.04]} />
        <PlasticMat color="#2a2a2c" roughness={0.4} metalness={0.3} />
      </mesh>
      {/* Bezel / chassis */}
      <mesh position={[0, 0.36, -0.01]} castShadow receiveShadow>
        <boxGeometry args={[0.62, 0.38, 0.038]} />
        <PlasticMat color="#1e1e20" roughness={0.42} metalness={0.15} />
      </mesh>
      {/* Thin silver rim edge */}
      <mesh position={[0, 0.36, 0.01]}>
        <boxGeometry args={[0.625, 0.385, 0.004]} />
        <PlasticMat color="#4a4a4e" roughness={0.3} metalness={0.55} />
      </mesh>
      {/* Screen glass — dark with subtle cool UI glow */}
      <mesh position={[0, 0.36, 0.012]}>
        <boxGeometry args={[0.545, 0.31, 0.006]} />
        <meshStandardMaterial
          color="#0a1018"
          roughness={0.18}
          metalness={0.05}
          emissive="#4a6aa8"
          emissiveIntensity={0.18}
          envMapIntensity={0.7}
        />
      </mesh>
      {/* Soft UI reflection bars */}
      <mesh position={[-0.12, 0.4, 0.016]}>
        <boxGeometry args={[0.18, 0.012, 0.001]} />
        <meshStandardMaterial
          color="#8eb0ff"
          emissive="#6c8cff"
          emissiveIntensity={0.35}
          roughness={0.4}
          metalness={0}
          transparent
          opacity={0.35}
        />
      </mesh>
      <mesh position={[-0.08, 0.36, 0.016]}>
        <boxGeometry args={[0.12, 0.08, 0.001]} />
        <meshStandardMaterial
          color="#2a3a55"
          emissive="#3d5a8a"
          emissiveIntensity={0.2}
          roughness={0.5}
          metalness={0}
          transparent
          opacity={0.4}
        />
      </mesh>
    </group>
  );
}

function MechanicalKeyboard({ y }: { y: number }) {
  const keys = useMemo(() => {
    const out: { x: number; z: number; w: number }[] = [];
    const rows = 5;
    const cols = 14;
    const keyW = 0.028;
    const keyD = 0.028;
    const gap = 0.004;
    const startX = -((cols - 1) * (keyW + gap)) / 2;
    const startZ = -((rows - 1) * (keyD + gap)) / 2;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        // Skip corners of bottom row to suggest staggered layout / spacebar gap fill
        if (r === rows - 1 && (c < 2 || c > cols - 3)) continue;
        const w = r === rows - 1 && c >= 4 && c <= 9 ? 0 : keyW;
        if (w === 0) continue;
        out.push({
          x: startX + c * (keyW + gap),
          z: startZ + r * (keyD + gap),
          w: keyW,
        });
      }
    }
    // Spacebar
    out.push({ x: 0, z: startZ + 4 * (keyD + gap), w: 0.18 });
    return out;
  }, []);

  return (
    <group position={[-0.12, y, 0.2]} rotation={[-0.06, 0.04, 0]}>
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.018, 0.175]} />
        <PlasticMat color="#2f3033" roughness={0.55} metalness={0.12} />
      </mesh>
      {/* Case rim */}
      <mesh position={[0, 0.008, 0]}>
        <boxGeometry args={[0.508, 0.006, 0.182]} />
        <PlasticMat color="#232325" roughness={0.5} metalness={0.2} />
      </mesh>
      {keys.map((k, i) => (
        <mesh
          key={i}
          position={[k.x, 0.016, k.z]}
          castShadow
        >
          <boxGeometry args={[k.w, 0.01, k.w === 0.18 ? 0.028 : 0.026]} />
          <PlasticMat
            color={i % 17 === 0 ? "#3a4555" : "#d8d4cc"}
            roughness={0.55}
            metalness={0.05}
          />
        </mesh>
      ))}
    </group>
  );
}

function MousePadAndMouse({ y }: { y: number }) {
  return (
    <group position={[0.42, y, 0.22]}>
      <mesh position={[0, 0.002, 0]} receiveShadow>
        <boxGeometry args={[0.22, 0.004, 0.26]} />
        <meshStandardMaterial color="#2a2420" roughness={0.92} metalness={0} />
      </mesh>
      <mesh position={[0.02, 0.016, 0.02]} castShadow>
        <boxGeometry args={[0.065, 0.022, 0.11]} />
        <PlasticMat color="#1c1c1e" roughness={0.4} metalness={0.15} />
      </mesh>
      {/* Scroll wheel */}
      <mesh position={[0.02, 0.028, 0.01]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.008, 0.008, 0.012, 10]} />
        <PlasticMat color="#55555a" roughness={0.35} metalness={0.4} />
      </mesh>
    </group>
  );
}

function Notebook({ y }: { y: number }) {
  return (
    <group position={[-0.68, y, -0.08]} rotation={[0, 0.25, 0]}>
      {/* Cover board */}
      <mesh rotation={[0.12, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.22, 0.012, 0.28]} />
        <meshStandardMaterial
          color="#5c3d28"
          roughness={0.85}
          metalness={0}
        />
      </mesh>
      {/* Spine edge */}
      <mesh position={[-0.1, 0.006, 0]} rotation={[0.12, 0, 0]}>
        <boxGeometry args={[0.018, 0.022, 0.275]} />
        <meshStandardMaterial color="#4a301c" roughness={0.8} metalness={0} />
      </mesh>
      {/* Page block */}
      <mesh position={[0.01, 0.014, 0.005]} rotation={[0.1, 0, 0]} castShadow>
        <boxGeometry args={[0.195, 0.014, 0.26]} />
        <meshStandardMaterial
          color="#f2ebe0"
          roughness={0.95}
          metalness={0}
        />
      </mesh>
      {/* Open page hint */}
      <mesh position={[0.04, 0.024, 0.01]} rotation={[0.08, 0.02, 0]}>
        <boxGeometry args={[0.09, 0.002, 0.24]} />
        <meshStandardMaterial color="#faf6ef" roughness={0.97} metalness={0} />
      </mesh>
      {/* Ruled line suggestion */}
      {[0.04, 0.0, -0.04].map((z, i) => (
        <mesh
          key={i}
          position={[0.04, 0.026, z]}
          rotation={[0.08, 0.02, 0]}
        >
          <boxGeometry args={[0.07, 0.0005, 0.002]} />
          <meshStandardMaterial
            color="#b8c4d4"
            roughness={1}
            metalness={0}
            transparent
            opacity={0.55}
          />
        </mesh>
      ))}
    </group>
  );
}

function Documents({ y }: { y: number }) {
  const sheets = [
    { x: 0, y: 0, z: 0, rot: 0.05, color: "#f5f0e6" },
    { x: 0.012, y: 0.008, z: 0.006, rot: -0.02, color: "#efe8dc" },
    { x: 0.02, y: 0.016, z: 0.01, rot: 0.08, color: "#f8f4ec" },
  ] as const;

  return (
    <group position={[0.72, y, 0.1]}>
      {sheets.map((s, i) => (
        <mesh
          key={i}
          position={[s.x, s.y, s.z]}
          rotation={[-0.02, s.rot, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry args={[0.17, 0.006, 0.23]} />
          <meshStandardMaterial
            color={s.color}
            roughness={0.92}
            metalness={0}
          />
        </mesh>
      ))}
      {/* Letterhead bar on top sheet */}
      <mesh position={[0.02, 0.02, -0.08]} rotation={[-0.02, 0.08, 0]}>
        <boxGeometry args={[0.1, 0.001, 0.012]} />
        <meshStandardMaterial
          color="#8a7a60"
          roughness={0.9}
          metalness={0}
          transparent
          opacity={0.45}
        />
      </mesh>
    </group>
  );
}

function Mug({ y }: { y: number }) {
  return (
    <group position={[0.78, y, -0.26]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.048, 0.042, 0.095, 16]} />
        <meshStandardMaterial
          color="#c45c5c"
          roughness={0.4}
          metalness={0.05}
          envMapIntensity={0.55}
        />
      </mesh>
      {/* Inner coffee */}
      <mesh position={[0, 0.042, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.01, 16]} />
        <meshStandardMaterial color="#2a1810" roughness={0.85} metalness={0} />
      </mesh>
      {/* Handle */}
      <mesh position={[0.055, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <torusGeometry args={[0.028, 0.008, 8, 16, Math.PI]} />
        <meshStandardMaterial
          color="#b05050"
          roughness={0.45}
          metalness={0.05}
        />
      </mesh>
    </group>
  );
}

function DeskLamp({ y }: { y: number }) {
  /** Compact arm lamp on the left — stays clear of window view. */
  return (
    <group position={[-0.78, y, -0.28]}>
      <mesh position={[0, 0.01, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.065, 0.016, 16]} />
        <PlasticMat color="#3a3835" roughness={0.4} metalness={0.35} />
      </mesh>
      <mesh position={[0, 0.08, 0]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.14, 10]} />
        <PlasticMat color="#4a4844" roughness={0.35} metalness={0.45} />
      </mesh>
      <mesh position={[0.05, 0.15, 0.04]} rotation={[0.4, 0.5, 0.2]} castShadow>
        <cylinderGeometry args={[0.01, 0.01, 0.16, 8]} />
        <PlasticMat color="#4a4844" roughness={0.35} metalness={0.45} />
      </mesh>
      <mesh
        position={[0.11, 0.18, 0.1]}
        rotation={[0.85, 0.2, 0]}
        castShadow
      >
        <cylinderGeometry args={[0.04, 0.055, 0.05, 12, 1, true]} />
        <meshStandardMaterial
          color="#e8dcc8"
          roughness={0.65}
          metalness={0.05}
          side={THREE.DoubleSide}
          emissive="#fff2cc"
          emissiveIntensity={0.12}
        />
      </mesh>
      {/* Soft fill under shade */}
      <mesh position={[0.11, 0.16, 0.1]}>
        <sphereGeometry args={[0.025, 10, 8]} />
        <meshStandardMaterial
          color="#fff5d6"
          emissive="#ffe8a0"
          emissiveIntensity={0.55}
          roughness={0.8}
          metalness={0}
        />
      </mesh>
    </group>
  );
}

function DeskMesh({
  hovered,
  active,
}: {
  hovered: boolean;
  active: boolean;
}) {
  const glow = hovered || active;
  const emissiveIntensity = hovered ? 0.18 : active ? 0.08 : 0;

  const woodTop = useDeskWoodTextures(
    DESK_TOP_W / DESK_WOOD_TILE_M,
    DESK_TOP_D / DESK_WOOD_TILE_M,
  );
  const woodLeg = useDeskWoodTextures(
    LEG / DESK_WOOD_TILE_M,
    DESK_TOP_Y / DESK_WOOD_TILE_M,
  );
  const woodDrawer = useDeskWoodTextures(0.45, 0.55);

  const halfW = DESK_TOP_W / 2 - 0.1;
  const halfD = DESK_TOP_D / 2 - 0.09;
  const legH = DESK_TOP_Y - TOP_THICK / 2 - APRON_H;
  const apronY = DESK_TOP_Y - TOP_THICK / 2 - APRON_H / 2;
  const topY = DESK_TOP_Y;
  const surfaceY = DESK_TOP_Y + TOP_THICK / 2;

  const drawerW = 0.42;
  const drawerD = DESK_TOP_D - 0.12;
  const drawerX = DESK_TOP_W / 2 - drawerW / 2 - 0.06;

  return (
    <group>
      {/* Thick wood top */}
      <mesh position={[0, topY, 0]} castShadow receiveShadow>
        <boxGeometry args={[DESK_TOP_W, TOP_THICK, DESK_TOP_D]} />
        <WoodMat
          maps={woodTop}
          tint={WOOD_TINT}
          roughness={0.68}
          emissive={glow ? "#d4a853" : undefined}
          emissiveIntensity={emissiveIntensity}
        />
      </mesh>

      {/* Front / back edge lip (slight overhang ribbon) */}
      {(
        [
          [0, topY - TOP_THICK / 2 - 0.008, DESK_TOP_D / 2 + LIP_OVER / 2],
          [0, topY - TOP_THICK / 2 - 0.008, -DESK_TOP_D / 2 - LIP_OVER / 2],
        ] as const
      ).map((pos, i) => (
        <mesh key={`lip-z-${i}`} position={pos} castShadow>
          <boxGeometry args={[DESK_TOP_W + LIP_OVER * 2, 0.016, LIP_OVER + 0.01]} />
          <WoodMat maps={woodTop} tint={WOOD_EDGE_TINT} roughness={0.72} />
        </mesh>
      ))}
      {(
        [
          [DESK_TOP_W / 2 + LIP_OVER / 2, topY - TOP_THICK / 2 - 0.008, 0],
          [-DESK_TOP_W / 2 - LIP_OVER / 2, topY - TOP_THICK / 2 - 0.008, 0],
        ] as const
      ).map((pos, i) => (
        <mesh key={`lip-x-${i}`} position={pos} castShadow>
          <boxGeometry args={[LIP_OVER + 0.01, 0.016, DESK_TOP_D]} />
          <WoodMat maps={woodTop} tint={WOOD_EDGE_TINT} roughness={0.72} />
        </mesh>
      ))}

      {/* Apron rails */}
      <mesh position={[0, apronY, DESK_TOP_D / 2 - APRON_T / 2]} castShadow>
        <boxGeometry args={[DESK_TOP_W - 0.12, APRON_H, APRON_T]} />
        <WoodMat maps={woodTop} tint={WOOD_EDGE_TINT} roughness={0.75} />
      </mesh>
      <mesh position={[0, apronY, -DESK_TOP_D / 2 + APRON_T / 2]} castShadow>
        <boxGeometry args={[DESK_TOP_W - 0.12, APRON_H, APRON_T]} />
        <WoodMat maps={woodTop} tint={WOOD_EDGE_TINT} roughness={0.75} />
      </mesh>
      <mesh position={[DESK_TOP_W / 2 - APRON_T / 2 - 0.04, apronY, 0]} castShadow>
        <boxGeometry args={[APRON_T, APRON_H, DESK_TOP_D - 0.1]} />
        <WoodMat maps={woodTop} tint={WOOD_EDGE_TINT} roughness={0.75} />
      </mesh>
      <mesh position={[-DESK_TOP_W / 2 + APRON_T / 2 + 0.04, apronY, 0]} castShadow>
        <boxGeometry args={[APRON_T, APRON_H, DESK_TOP_D - 0.1]} />
        <WoodMat maps={woodTop} tint={WOOD_EDGE_TINT} roughness={0.75} />
      </mesh>

      {/* Rear cable tray / modesty panel trough */}
      <mesh
        position={[0, apronY - 0.02, -DESK_TOP_D / 2 + 0.08]}
        castShadow
      >
        <boxGeometry args={[DESK_TOP_W * 0.55, 0.035, 0.08]} />
        <PlasticMat color="#3a3632" roughness={0.7} metalness={0.15} />
      </mesh>

      {/* Pedestal drawers (right) */}
      <group position={[drawerX, 0, 0]}>
        <mesh
          position={[0, (DESK_TOP_Y - TOP_THICK / 2 - APRON_H) / 2, 0]}
          castShadow
          receiveShadow
        >
          <boxGeometry
            args={[drawerW, DESK_TOP_Y - TOP_THICK / 2 - APRON_H, drawerD]}
          />
          <WoodMat maps={woodDrawer} tint={WOOD_LEG_TINT} roughness={0.74} />
        </mesh>
        {([0.18, 0.38, 0.55] as const).map((fy, i) => (
          <group key={i} position={[0, fy, drawerD / 2 - 0.01]}>
            <mesh castShadow>
              <boxGeometry args={[drawerW - 0.04, 0.14, 0.018]} />
              <WoodMat maps={woodDrawer} tint={WOOD_TINT} roughness={0.7} />
            </mesh>
            {/* Drawer pull */}
            <mesh position={[0, 0, 0.012]}>
              <boxGeometry args={[0.08, 0.012, 0.01]} />
              <PlasticMat color="#8a7a55" roughness={0.3} metalness={0.65} />
            </mesh>
          </group>
        ))}
      </group>

      {/* Legs */}
      {(
        [
          [-halfW, halfD],
          [halfW * 0.35, halfD],
          [-halfW, -halfD],
          [halfW * 0.35, -halfD],
        ] as const
      ).map(([x, z], index) => (
        <group key={index} position={[x, legH / 2, z]}>
          <mesh castShadow receiveShadow>
            <boxGeometry args={[LEG, legH, LEG]} />
            <WoodMat maps={woodLeg} tint={WOOD_LEG_TINT} roughness={0.78} />
          </mesh>
          {/* Slight foot pad */}
          <mesh position={[0, -legH / 2 + 0.008, 0]}>
            <boxGeometry args={[LEG_TAPER + 0.01, 0.016, LEG_TAPER + 0.01]} />
            <PlasticMat color="#2a2420" roughness={0.85} metalness={0.05} />
          </mesh>
        </group>
      ))}

      <Monitor y={surfaceY} />
      <MechanicalKeyboard y={surfaceY + 0.01} />
      <MousePadAndMouse y={surfaceY} />
      <Notebook y={surfaceY + 0.01} />
      <Documents y={surfaceY + 0.01} />
      <Mug y={surfaceY + 0.05} />
      <DeskLamp y={surfaceY} />
    </group>
  );
}

export function Desk({ object, onSelect, isActive }: RoomObjectMeshProps) {
  return (
    <InteractiveObject
      object={object}
      onSelect={onSelect}
      isActive={isActive}
    >
      {({ hovered, isActive: active }) => (
        <DeskMesh hovered={hovered} active={active} />
      )}
    </InteractiveObject>
  );
}
