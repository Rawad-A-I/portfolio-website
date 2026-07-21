"use client";

import { useEffect, useMemo } from "react";
import * as THREE from "three";
import { WALL_THICKNESS } from "@/lib/room/dimensions";

type OutdoorSceneryProps = {
  width: number;
  height: number;
};

/**
 * Always-visible outdoor view: sky gradient + sun + soft horizon.
 * Drawn on a canvas texture — no video / network dependency.
 */
function makeHorizonSkyTexture() {
  const w = 640;
  const h = 480;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Warm sky — soft blue into golden haze near the horizon
  const sky = ctx.createLinearGradient(0, 0, 0, h);
  sky.addColorStop(0, "#6a9fd4");
  sky.addColorStop(0.38, "#a8c8e0");
  sky.addColorStop(0.58, "#e8d4b0");
  sky.addColorStop(0.72, "#d4b078");
  sky.addColorStop(1, "#9a7a48");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Soft sun disc + warm glow
  const sunX = w * 0.68;
  const sunY = h * 0.32;
  const glow = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, w * 0.28);
  glow.addColorStop(0, "rgba(255, 252, 230, 1)");
  glow.addColorStop(0.12, "rgba(255, 236, 170, 0.9)");
  glow.addColorStop(0.35, "rgba(255, 200, 110, 0.35)");
  glow.addColorStop(0.65, "rgba(255, 180, 90, 0.1)");
  glow.addColorStop(1, "rgba(255, 180, 90, 0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, w, h);

  ctx.beginPath();
  ctx.arc(sunX, sunY, 22, 0, Math.PI * 2);
  ctx.fillStyle = "#fff8d8";
  ctx.fill();

  // Distant ground band
  const groundY = h * 0.7;
  const ground = ctx.createLinearGradient(0, groundY, 0, h);
  ground.addColorStop(0, "#7a6a48");
  ground.addColorStop(0.45, "#5c4e36");
  ground.addColorStop(1, "#3e3424");
  ctx.fillStyle = ground;
  ctx.fillRect(0, groundY, w, h - groundY);

  // Soft horizon haze line
  const haze = ctx.createLinearGradient(0, groundY - 18, 0, groundY + 12);
  haze.addColorStop(0, "rgba(240, 220, 180, 0)");
  haze.addColorStop(0.45, "rgba(245, 228, 190, 0.55)");
  haze.addColorStop(1, "rgba(200, 170, 120, 0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, groundY - 18, w, 30);

  // Very soft distant treeline silhouettes (optional depth, still simple)
  ctx.fillStyle = "rgba(40, 48, 28, 0.45)";
  for (let i = 0; i < 14; i++) {
    const tx = (i / 13) * w + Math.sin(i * 1.7) * 8;
    const th = 28 + (i % 5) * 10;
    const tw = 18 + (i % 3) * 6;
    ctx.beginPath();
    ctx.moveTo(tx - tw / 2, groundY + 4);
    ctx.lineTo(tx, groundY - th);
    ctx.lineTo(tx + tw / 2, groundY + 4);
    ctx.closePath();
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** Local Z: past outer face of −Z wall so the pane fills the cutout from inside. */
const OUTDOOR_Z = -(WALL_THICKNESS / 2 + 0.08);

export function OutdoorScenery({ width, height }: OutdoorSceneryProps) {
  const skyMap = useMemo(() => makeHorizonSkyTexture(), []);

  useEffect(() => {
    return () => {
      skyMap.dispose();
    };
  }, [skyMap]);

  return (
    <mesh position={[0, 0, OUTDOOR_Z]} renderOrder={-1}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial
        map={skyMap}
        toneMapped={false}
        depthWrite={true}
        side={THREE.FrontSide}
      />
    </mesh>
  );
}
