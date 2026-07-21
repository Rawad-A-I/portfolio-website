"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";

/** Ensures an initial frame renders when frameloop is "demand". */
export function RoomDemandInvalidator() {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    invalidate();
  }, [invalidate]);

  return null;
}
