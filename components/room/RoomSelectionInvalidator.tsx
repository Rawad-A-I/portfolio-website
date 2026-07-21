"use client";

import { useThree } from "@react-three/fiber";
import { useEffect } from "react";
import type { RoomPanelSelection } from "@/lib/room/types";

type RoomSelectionInvalidatorProps = {
  activeSelection: RoomPanelSelection | null;
};

export function RoomSelectionInvalidator({
  activeSelection,
}: RoomSelectionInvalidatorProps) {
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    invalidate();
  }, [activeSelection, invalidate]);

  return null;
}
