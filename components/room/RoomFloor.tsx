"use client";

import { useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";
import { ROOM_DEPTH, ROOM_WIDTH } from "@/lib/room/dimensions";

/** Polyhaven plank tile ≈ 2 m. */
const FLOOR_REPEAT_X = ROOM_WIDTH / 2;
const FLOOR_REPEAT_Z = ROOM_DEPTH / 2;

const DIFF_MAP = "/textures/floor/plank_diff_2k.jpg";
const NORMAL_MAP = "/textures/floor/plank_nor_gl_2k.jpg";
const ROUGH_MAP = "/textures/floor/plank_rough_2k.jpg";

export function RoomFloor() {
  const invalidate = useThree((state) => state.invalidate);
  const [srcMap, srcNormal, srcRough] = useTexture([
    DIFF_MAP,
    NORMAL_MAP,
    ROUGH_MAP,
  ]);

  const { map, normalMap, roughnessMap } = useMemo(() => {
    const clone = (src: THREE.Texture) => {
      const tex = src.clone();
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(FLOOR_REPEAT_X, FLOOR_REPEAT_Z);
      tex.anisotropy = 8;
      tex.needsUpdate = true;
      return tex;
    };
    const map = clone(srcMap);
    const normalMap = clone(srcNormal);
    const roughnessMap = clone(srcRough);
    map.colorSpace = THREE.SRGBColorSpace;
    normalMap.colorSpace = THREE.NoColorSpace;
    roughnessMap.colorSpace = THREE.NoColorSpace;
    return { map, normalMap, roughnessMap };
  }, [srcMap, srcNormal, srcRough]);

  useLayoutEffect(() => {
    invalidate();
    return () => {
      map.dispose();
      normalMap.dispose();
      roughnessMap.dispose();
    };
  }, [map, normalMap, roughnessMap, invalidate]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
      <planeGeometry args={[ROOM_WIDTH, ROOM_DEPTH]} />
      <meshStandardMaterial
        map={map}
        normalMap={normalMap}
        roughnessMap={roughnessMap}
        color="#fff6ea"
        roughness={1}
        metalness={0.02}
        envMapIntensity={0.4}
      />
    </mesh>
  );
}
