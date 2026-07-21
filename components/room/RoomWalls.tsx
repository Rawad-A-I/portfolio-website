"use client";

import type { Texture } from "three";
import {
  DOOR_HEIGHT,
  DOOR_OFFSET_Z,
  DOOR_WIDTH,
  ROOM_DEPTH,
  ROOM_HALF_D,
  ROOM_HALF_W,
  ROOM_HEIGHT,
  ROOM_WIDTH,
  WALL_THICKNESS,
  WINDOW_HEIGHT,
  WINDOW_SILL_Y,
  WINDOW_TOP_Y,
  WINDOW_WIDTH,
} from "@/lib/room/dimensions";
import {
  LAMINATE_TILE_M,
  useLaminateTextures,
} from "./materials/useLaminateTextures";

const WALL_REPEAT_U = ROOM_WIDTH / LAMINATE_TILE_M;
const WALL_REPEAT_V = ROOM_HEIGHT / LAMINATE_TILE_M;
const SIDE_REPEAT_U = ROOM_DEPTH / LAMINATE_TILE_M;

function WallMaterial({
  map,
  normalMap,
  roughnessMap,
}: {
  map: Texture;
  normalMap: Texture;
  roughnessMap: Texture;
}) {
  return (
    <meshStandardMaterial
      map={map}
      normalMap={normalMap}
      roughnessMap={roughnessMap}
      normalScale={[0.85, 0.85]}
      color="#fff8f0"
      roughness={1}
      metalness={0}
      envMapIntensity={0.35}
    />
  );
}

type SegProps = {
  position: [number, number, number];
  size: [number, number, number];
  textures: { map: Texture; normalMap: Texture; roughnessMap: Texture };
};

function WallSeg({ position, size, textures }: SegProps) {
  return (
    <mesh position={position} castShadow receiveShadow>
      <boxGeometry args={size} />
      <WallMaterial {...textures} />
    </mesh>
  );
}

export function RoomWalls() {
  const longTex = useLaminateTextures(WALL_REPEAT_U, WALL_REPEAT_V);
  const sideTex = useLaminateTextures(SIDE_REPEAT_U, WALL_REPEAT_V);

  const sideOfWindow = (ROOM_WIDTH - WINDOW_WIDTH) / 2;
  const belowH = WINDOW_SILL_Y;
  const aboveH = ROOM_HEIGHT - WINDOW_TOP_Y;
  const zBack = -ROOM_HALF_D;

  const doorZ0 = DOOR_OFFSET_Z - DOOR_WIDTH / 2;
  const doorZ1 = DOOR_OFFSET_Z + DOOR_WIDTH / 2;
  const doorBackLen = doorZ0 - -ROOM_HALF_D;
  const doorFrontLen = ROOM_HALF_D - doorZ1;
  const doorAboveH = ROOM_HEIGHT - DOOR_HEIGHT;
  const xRight = ROOM_HALF_W;

  return (
    <>
      {/* −Z back — window opening (centered) */}
      <WallSeg
        position={[-(WINDOW_WIDTH / 2 + sideOfWindow / 2), ROOM_HEIGHT / 2, zBack]}
        size={[sideOfWindow, ROOM_HEIGHT, WALL_THICKNESS]}
        textures={longTex}
      />
      <WallSeg
        position={[WINDOW_WIDTH / 2 + sideOfWindow / 2, ROOM_HEIGHT / 2, zBack]}
        size={[sideOfWindow, ROOM_HEIGHT, WALL_THICKNESS]}
        textures={longTex}
      />
      <WallSeg
        position={[0, belowH / 2, zBack]}
        size={[WINDOW_WIDTH, belowH, WALL_THICKNESS]}
        textures={longTex}
      />
      <WallSeg
        position={[0, WINDOW_TOP_Y + aboveH / 2, zBack]}
        size={[WINDOW_WIDTH, aboveH, WALL_THICKNESS]}
        textures={longTex}
      />

      {/* +Z front (full) */}
      <WallSeg
        position={[0, ROOM_HEIGHT / 2, ROOM_HALF_D]}
        size={[ROOM_WIDTH, ROOM_HEIGHT, WALL_THICKNESS]}
        textures={longTex}
      />

      {/* −X left (full) */}
      <WallSeg
        position={[-ROOM_HALF_W, ROOM_HEIGHT / 2, 0]}
        size={[WALL_THICKNESS, ROOM_HEIGHT, ROOM_DEPTH]}
        textures={sideTex}
      />

      {/* +X right — door opening on short wall */}
      <WallSeg
        position={[xRight, ROOM_HEIGHT / 2, -ROOM_HALF_D + doorBackLen / 2]}
        size={[WALL_THICKNESS, ROOM_HEIGHT, doorBackLen]}
        textures={sideTex}
      />
      <WallSeg
        position={[xRight, ROOM_HEIGHT / 2, doorZ1 + doorFrontLen / 2]}
        size={[WALL_THICKNESS, ROOM_HEIGHT, doorFrontLen]}
        textures={sideTex}
      />
      <WallSeg
        position={[xRight, DOOR_HEIGHT + doorAboveH / 2, DOOR_OFFSET_Z]}
        size={[WALL_THICKNESS, doorAboveH, DOOR_WIDTH]}
        textures={sideTex}
      />
    </>
  );
}
