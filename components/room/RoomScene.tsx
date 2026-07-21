"use client";

import { getAllRoomObjects, getRoomObject } from "@/lib/room/objectRegistry";
import type { RoomObjectId, RoomPanelSelection } from "@/lib/room/types";
import { InteractiveObject } from "./interactions/InteractiveObject";
import { RoomAmbientDetails } from "./RoomAmbientDetails";
import { RoomCeiling } from "./RoomCeiling";
import { RoomControls } from "./RoomControls";
import { RoomFloor } from "./RoomFloor";
import { RoomLighting } from "./RoomLighting";
import { RoomSelectionInvalidator } from "./RoomSelectionInvalidator";
import { RoomWalls } from "./RoomWalls";

type RoomSceneProps = {
  onPanelSelect: (selection: RoomPanelSelection) => void;
  activeSelection: RoomPanelSelection | null;
};

function toSelection(id: RoomObjectId): RoomPanelSelection {
  const object = getRoomObject(id);
  return {
    objectId: id,
    panelKey: object.panelKey,
    title: object.label,
    tagline: object.tagline,
  };
}

export function RoomScene({ onPanelSelect, activeSelection }: RoomSceneProps) {
  const activeObjectId = activeSelection?.objectId ?? null;
  const selectObject = (id: RoomObjectId) => onPanelSelect(toSelection(id));

  return (
    <>
      <RoomSelectionInvalidator activeSelection={activeSelection} />
      <RoomLighting />
      <RoomControls />
      <RoomAmbientDetails />

      <RoomFloor />
      <RoomWalls />
      <RoomCeiling />

      {getAllRoomObjects().map((object) => {
        if (object.meshComponent) {
          const Mesh = object.meshComponent;
          return (
            <Mesh
              key={object.id}
              object={object}
              onSelect={selectObject}
              isActive={activeObjectId === object.id}
            />
          );
        }

        return (
          <InteractiveObject
            key={object.id}
            object={object}
            onSelect={selectObject}
            isActive={activeObjectId === object.id}
          />
        );
      })}
    </>
  );
}
