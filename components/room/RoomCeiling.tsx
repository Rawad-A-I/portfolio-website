"use client";

import { ROOM_DEPTH, ROOM_HEIGHT, ROOM_WIDTH } from "@/lib/room/dimensions";
import {
  LAMINATE_TILE_M,
  useLaminateTextures,
} from "./materials/useLaminateTextures";

const CEILING_REPEAT_X = ROOM_WIDTH / LAMINATE_TILE_M;
const CEILING_REPEAT_Z = ROOM_DEPTH / LAMINATE_TILE_M;

export function RoomCeiling() {
  const { map, normalMap, roughnessMap } = useLaminateTextures(
    CEILING_REPEAT_X,
    CEILING_REPEAT_Z,
  );

  return (
    <mesh
      rotation={[Math.PI / 2, 0, 0]}
      position={[0, ROOM_HEIGHT, 0]}
      receiveShadow
    >
      <planeGeometry args={[ROOM_WIDTH, ROOM_DEPTH]} />
      <meshStandardMaterial
        map={map}
        normalMap={normalMap}
        roughnessMap={roughnessMap}
        normalScale={[0.7, 0.7]}
        color="#fff6ea"
        roughness={1}
        metalness={0}
        envMapIntensity={0.3}
      />
    </mesh>
  );
}
