"use client";

import { useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";

/** ambientCG Wood051 physical tile ≈ 1 m. */
export const DESK_WOOD_TILE_M = 1;

const WOOD_DIFF = "/textures/desk/wood_diff_2k.jpg";
const WOOD_NORMAL = "/textures/desk/wood_nor_gl_2k.jpg";
const WOOD_ROUGH = "/textures/desk/wood_rough_2k.jpg";

function configureMaps(
  textures: THREE.Texture[],
  repeatX: number,
  repeatY: number,
  colorSpaces: THREE.ColorSpace[],
) {
  textures.forEach((tex, i) => {
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(repeatX, repeatY);
    tex.anisotropy = 8;
    tex.colorSpace = colorSpaces[i]!;
    tex.needsUpdate = true;
  });
}

export function useDeskWoodTextures(repeatX: number, repeatY: number) {
  const invalidate = useThree((state) => state.invalidate);
  const [srcMap, srcNormal, srcRough] = useTexture([
    WOOD_DIFF,
    WOOD_NORMAL,
    WOOD_ROUGH,
  ]);

  const maps = useMemo(() => {
    const clone = (src: THREE.Texture) => src.clone();
    const map = clone(srcMap);
    const normalMap = clone(srcNormal);
    const roughnessMap = clone(srcRough);
    configureMaps(
      [map, normalMap, roughnessMap],
      repeatX,
      repeatY,
      [THREE.SRGBColorSpace, THREE.NoColorSpace, THREE.NoColorSpace],
    );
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
