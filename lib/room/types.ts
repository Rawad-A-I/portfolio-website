import type { ComponentType } from "react";

export const ROOM_OBJECT_IDS = [
  "desk",
  "workbench",
  "bookshelf",
  "timeline",
  "cabinet",
  "safe",
  "window",
  "door",
  "server-rack",
  "filing-cabinet",
  "trophy-shelf",
] as const;

export type RoomObjectId = (typeof ROOM_OBJECT_IDS)[number];

export type Vec3 = [number, number, number];

export type RoomObjectPanelKey =
  | "identity"
  | "projects"
  | "education"
  | "experience"
  | "skills"
  | "security"
  | "future"
  | "contact"
  | "infrastructure"
  | "documents"
  | "achievements";

export type RoomPanelSelection = {
  objectId: RoomObjectId;
  panelKey: RoomObjectPanelKey;
  title: string;
  tagline: string;
};

export type RoomObjectDefinition = {
  id: RoomObjectId;
  label: string;
  tagline: string;
  glowColor: string;
  position: Vec3;
  rotation?: Vec3;
  scale?: Vec3;
  hitBox?: Vec3;
  panelKey: RoomObjectPanelKey;
  panelComponent?: ComponentType;
  meshComponent?: ComponentType<RoomObjectMeshProps>;
};

export type RoomObjectMeshProps = {
  object: RoomObjectDefinition;
  onSelect: (id: RoomObjectId) => void;
  isActive?: boolean;
};

export type RoomPanelState = {
  activeObjectId: RoomObjectId | null;
};
