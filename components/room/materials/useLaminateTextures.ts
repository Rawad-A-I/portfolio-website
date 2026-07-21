"use client";

import { useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";

const DIFF_MAP = "/textures/walls/laminate_diff_2k.jpg";
const NORMAL_MAP = "/textures/walls/laminate_nor_gl_2k.jpg";
const ROUGH_MAP = "/textures/walls/laminate_rough_2k.jpg";

/** Polyhaven laminate_floor_02 tile ≈ 2 m. */
export const LAMINATE_TILE_M = 2;

export function useLaminateTextures(repeatX: number, repeatY: number) {
  const invalidate = useThree((state) => state.invalidate);
  const [srcMap, srcNormal, srcRough] = useTexture([
    DIFF_MAP,
    NORMAL_MAP,
    ROUGH_MAP,
  ]);

  const maps = useMemo(() => {
    const clone = (src: THREE.Texture) => {
      const tex = src.clone();
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeatX, repeatY);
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
  }, [srcMap, srcNormal, srcRough, repeatX, repeatY]);

  useLayoutEffect(() => {
    invalidate();
    return () => {
      maps.map.dispose();
      maps.normalMap.dispose();
      maps.roughnessMap.dispose();
    };
  }, [maps, invalidate]);

  return maps;
}
