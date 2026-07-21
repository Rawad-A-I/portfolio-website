"use client";

import { useTexture } from "@react-three/drei";
import { useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo } from "react";
import * as THREE from "three";

/** ambientCG Wood062 physical tile ≈ 1 m. */
export const DOOR_WOOD_TILE_M = 1;

const WOOD_DIFF = "/textures/door/wood_diff_2k.jpg";
const WOOD_NORMAL = "/textures/door/wood_nor_gl_2k.jpg";
const WOOD_ROUGH = "/textures/door/wood_rough_2k.jpg";
const WOOD_AO = "/textures/door/wood_ao_2k.jpg";

const BRASS_DIFF = "/textures/door/brass_diff_1k.jpg";
const BRASS_NORMAL = "/textures/door/brass_nor_gl_1k.jpg";
const BRASS_ROUGH = "/textures/door/brass_rough_1k.jpg";
const BRASS_METAL = "/textures/door/brass_metal_1k.jpg";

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

export function useDoorWoodTextures(repeatX: number, repeatY: number) {
  const invalidate = useThree((state) => state.invalidate);
  const [srcMap, srcNormal, srcRough, srcAo] = useTexture([
    WOOD_DIFF,
    WOOD_NORMAL,
    WOOD_ROUGH,
    WOOD_AO,
  ]);

  const maps = useMemo(() => {
    const clone = (src: THREE.Texture) => src.clone();
    const map = clone(srcMap);
    const normalMap = clone(srcNormal);
    const roughnessMap = clone(srcRough);
    const aoMap = clone(srcAo);
    configureMaps(
      [map, normalMap, roughnessMap, aoMap],
      repeatX,
      repeatY,
      [
        THREE.SRGBColorSpace,
        THREE.NoColorSpace,
        THREE.NoColorSpace,
        THREE.NoColorSpace,
      ],
    );
    // Vertical grain for door stiles/panels
    for (const tex of [map, normalMap, roughnessMap, aoMap]) {
      tex.center.set(0.5, 0.5);
      tex.rotation = Math.PI / 2;
    }
    return { map, normalMap, roughnessMap, aoMap };
  }, [srcMap, srcNormal, srcRough, srcAo, repeatX, repeatY]);

  useLayoutEffect(() => {
    invalidate();
    return () => {
      maps.map.dispose();
      maps.normalMap.dispose();
      maps.roughnessMap.dispose();
      maps.aoMap.dispose();
    };
  }, [maps, invalidate]);

  return maps;
}

export function useDoorBrassTextures(repeat = 1.5) {
  const invalidate = useThree((state) => state.invalidate);
  const [srcMap, srcNormal, srcRough, srcMetal] = useTexture([
    BRASS_DIFF,
    BRASS_NORMAL,
    BRASS_ROUGH,
    BRASS_METAL,
  ]);

  const maps = useMemo(() => {
    const clone = (src: THREE.Texture) => src.clone();
    const map = clone(srcMap);
    const normalMap = clone(srcNormal);
    const roughnessMap = clone(srcRough);
    const metalnessMap = clone(srcMetal);
    configureMaps(
      [map, normalMap, roughnessMap, metalnessMap],
      repeat,
      repeat,
      [
        THREE.SRGBColorSpace,
        THREE.NoColorSpace,
        THREE.NoColorSpace,
        THREE.NoColorSpace,
      ],
    );
    return { map, normalMap, roughnessMap, metalnessMap };
  }, [srcMap, srcNormal, srcRough, srcMetal, repeat]);

  useLayoutEffect(() => {
    invalidate();
    return () => {
      maps.map.dispose();
      maps.normalMap.dispose();
      maps.roughnessMap.dispose();
      maps.metalnessMap.dispose();
    };
  }, [maps, invalidate]);

  return maps;
}
