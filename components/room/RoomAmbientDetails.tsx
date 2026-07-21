"use client";

/**
 * Lightweight ambient props — primitives only, no textures.
 * Placed near desk / walls for a lived-in feel.
 */

const STICKY_YELLOW = "#fef08a";
const STICKY_PINK = "#fbcfe8";
const STICKY_BLUE = "#bfdbfe";
const INK = "#374151";

function StickyNote({
  position,
  rotation,
  color,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  color: string;
}) {
  return (
    <group position={position} rotation={rotation}>
      <mesh>
        <planeGeometry args={[0.09, 0.09]} />
        <meshStandardMaterial color={color} roughness={0.95} side={2} />
      </mesh>
      <mesh position={[0, 0, 0.001]}>
        <planeGeometry args={[0.06, 0.004]} />
        <meshStandardMaterial color={INK} roughness={1} transparent opacity={0.35} side={2} />
      </mesh>
      <mesh position={[0, -0.015, 0.001]}>
        <planeGeometry args={[0.05, 0.003]} />
        <meshStandardMaterial color={INK} roughness={1} transparent opacity={0.25} side={2} />
      </mesh>
    </group>
  );
}

function CoffeeRing({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[-Math.PI / 2, 0, 0.3]}>
      <ringGeometry args={[0.045, 0.055, 16]} />
      <meshStandardMaterial color="#6b5344" roughness={1} transparent opacity={0.35} />
    </mesh>
  );
}

function CrumpledPaper({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[0.1, 0.6, 0.15]}>
      <boxGeometry args={[0.05, 0.03, 0.04]} />
      <meshStandardMaterial color="#e8e0d0" roughness={0.95} />
    </mesh>
  );
}

export function RoomAmbientDetails() {
  return (
    <group>
      {/* Desk area — clutter on desk top (centered under window) */}
      <group position={[0, 0.77, -2.9]} rotation={[0, 0.12, 0]}>
        <StickyNote
          position={[-0.55, 0.02, 0.25]}
          rotation={[-Math.PI / 2, 0, 0.15]}
          color={STICKY_YELLOW}
        />
        <StickyNote
          position={[-0.35, 0.02, 0.32]}
          rotation={[-Math.PI / 2, 0, -0.08]}
          color={STICKY_PINK}
        />
        <StickyNote
          position={[-0.15, 0.02, 0.28]}
          rotation={[-Math.PI / 2, 0, 0.22]}
          color={STICKY_BLUE}
        />
        <CoffeeRing position={[0.35, 0.001, -0.15]} />
        <CrumpledPaper position={[0.6, 0.01, 0.2]} />
      </group>
    </group>
  );
}
