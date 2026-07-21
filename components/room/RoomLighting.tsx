"use client";

import { ROOM_HALF_D, WINDOW_CENTER_Y } from "@/lib/room/dimensions";

export function RoomLighting() {
  return (
    <>
      <color attach="background" args={["#1a1528"]} />
      <fog attach="fog" args={["#1a1528", 6, 14]} />
      <ambientLight intensity={0.36} color="#f5e6c8" />
      <hemisphereLight
        args={["#f5e6b8", "#2a2218", 0.45]}
        position={[0, 4, 0]}
      />
      <directionalLight
        position={[2, 4, 1]}
        intensity={0.42}
        color="#ffd9a0"
        castShadow={false}
      />
      {/* Warm sunshine from −Z window — soft spill into the study */}
      <directionalLight
        position={[0.4, WINDOW_CENTER_Y + 0.8, -ROOM_HALF_D - 2.5]}
        intensity={0.7}
        color="#ffd4a0"
        castShadow={false}
      />
      <spotLight
        position={[0, WINDOW_CENTER_Y + 0.15, -ROOM_HALF_D - 0.35]}
        intensity={1.15}
        color="#ffe2b0"
        angle={0.62}
        penumbra={0.88}
        distance={9}
        decay={1.6}
        castShadow={false}
      />
      <pointLight
        position={[0, WINDOW_CENTER_Y - 0.2, -ROOM_HALF_D + 1.1]}
        intensity={0.38}
        color="#ffd4a0"
        distance={6}
        decay={2}
      />
      <pointLight position={[-1.2, 2.2, -1.2]} intensity={0.32} color="#ffb86a" />
      <pointLight position={[2.6, 2.4, -1.6]} intensity={0.18} color="#6c8cff" />
    </>
  );
}
