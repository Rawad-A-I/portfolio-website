import type { RoomObjectDefinition, RoomObjectId } from "./types";
import { ROOM_OBJECT_IDS } from "./types";
import {
  DESK_TOP_D,
  DOOR_HEIGHT,
  DOOR_OFFSET_Z,
  DOOR_WIDTH,
  ROOM_HALF_D,
  ROOM_HALF_W,
  TIMELINE_WALL_HEIGHT,
  TIMELINE_WALL_WIDTH,
  WINDOW_CENTER_Y,
  WINDOW_HEIGHT,
  WINDOW_WIDTH,
} from "./dimensions";
import { ContactPanel } from "@/components/room/panels/ContactPanel";
import { DeskPanel } from "@/components/room/panels/DeskPanel";
import { EducationPanel } from "@/components/room/panels/EducationPanel";
import { ExperiencePanel } from "@/components/room/panels/ExperiencePanel";
import { FuturePanel } from "@/components/room/panels/FuturePanel";
import { ProjectsPanel } from "@/components/room/panels/ProjectsPanel";
import { SecurityPanel } from "@/components/room/panels/SecurityPanel";
import { SkillsPanel } from "@/components/room/panels/SkillsPanel";
import { Bookshelf } from "@/components/room/objects/Bookshelf";
import { Desk } from "@/components/room/objects/Desk";
import { SecuritySafe } from "@/components/room/objects/SecuritySafe";
import { ToolCabinet } from "@/components/room/objects/ToolCabinet";
import { Door } from "@/components/room/objects/Door";
import { TimelineWall } from "@/components/room/objects/TimelineWall";
import { Window } from "@/components/room/objects/Window";
import { Workbench } from "@/components/room/objects/Workbench";
import { FilingCabinet } from "@/components/room/objects/FilingCabinet";
import { DocumentsPanel } from "@/components/room/panels/DocumentsPanel";
import { ServerRack } from "@/components/room/objects/ServerRack";
import { TrophyShelf } from "@/components/room/objects/TrophyShelf";
import { AchievementsPanel } from "@/components/room/panels/AchievementsPanel";
import { InfrastructurePanel } from "@/components/room/panels/InfrastructurePanel";

/** Flush-to-wall inset from inner face. */
const WALL_FLUSH = 0.12;

export const ROOM_OBJECTS: Record<RoomObjectId, RoomObjectDefinition> = {
  desk: {
    id: "desk",
    label: "Desk",
    tagline: "Identity & workspace",
    glowColor: "#d4a853",
    // Centered on window, flush to −Z wall; long axis ‖ wall; monitor faces +Z (into room)
    position: [0, 0, -ROOM_HALF_D + DESK_TOP_D / 2 + WALL_FLUSH],
    rotation: [0, 0, 0],
    // Covers top + pedestal drawers + monitor/lamp; stays clear of ±2.95 shelves / sill
    hitBox: [2.15, 1.35, 1.05],
    panelKey: "identity",
    panelComponent: DeskPanel,
    meshComponent: Desk,
  },
  workbench: {
    id: "workbench",
    label: "Workbench",
    tagline: "Projects & builds",
    glowColor: "#6c8cff",
    // −X wall under Experience Wall; 1.5× mesh — nudged +X off wall to clear deeper top
    position: [-ROOM_HALF_W + 0.5, 0, 0],
    rotation: [0, Math.PI / 2, 0],
    hitBox: [1.5, 1.2, 0.95],
    panelKey: "projects",
    panelComponent: ProjectsPanel,
    meshComponent: Workbench,
  },
  bookshelf: {
    id: "bookshelf",
    label: "Bookshelf",
    tagline: "Education & learning",
    glowColor: "#d4a853",
    // −Z wall, right of window; symmetric to trophy shelf
    position: [2.95, 1.85, -ROOM_HALF_D + WALL_FLUSH],
    rotation: [0, 0, 0],
    hitBox: [1.0, 1.1, 0.35],
    panelKey: "education",
    panelComponent: EducationPanel,
    meshComponent: Bookshelf,
  },
  timeline: {
    id: "timeline",
    label: "Experience Wall",
    tagline: "Career timeline",
    glowColor: "#d4a853",
    // Upper on −X short wall (opposite door); ~⅓ depth, centered z; frames face +X
    position: [-ROOM_HALF_W + WALL_FLUSH, 2.35, 0],
    rotation: [0, Math.PI / 2, 0],
    scale: [1, 1, 1],
    hitBox: [TIMELINE_WALL_WIDTH + 0.2, TIMELINE_WALL_HEIGHT + 0.2, 0.35],
    panelKey: "experience",
    meshComponent: TimelineWall,
    panelComponent: ExperiencePanel,
  },
  cabinet: {
    id: "cabinet",
    label: "Tool Cabinet",
    tagline: "Skills & tools",
    glowColor: "#d4a853",
    // −Z wall, below bookshelf; aligned in X, faces into room
    position: [2.95, 0.525, -ROOM_HALF_D + WALL_FLUSH],
    rotation: [0, 0, 0],
    hitBox: [0.95, 1.1, 0.5],
    panelKey: "skills",
    panelComponent: SkillsPanel,
    meshComponent: ToolCabinet,
  },
  safe: {
    id: "safe",
    label: "Security Safe",
    tagline: "Cybersecurity work",
    glowColor: "#c45c5c",
    // −X/−Z corner of window wall; alcove flush to both walls; door faces +Z
    position: [-ROOM_HALF_W + 0.49, 0.45, -ROOM_HALF_D + 0.31],
    rotation: [0, 0, 0],
    scale: [0.55, 0.65, 0.45],
    panelKey: "security",
    panelComponent: SecurityPanel,
    meshComponent: SecuritySafe,
  },
  window: {
    id: "window",
    label: "Window",
    tagline: "Future vision",
    glowColor: "#f5e6b8",
    position: [0, WINDOW_CENTER_Y, -ROOM_HALF_D + 0.02],
    rotation: [0, 0, 0],
    hitBox: [WINDOW_WIDTH + 0.15, WINDOW_HEIGHT + 0.15, 0.4],
    panelKey: "future",
    panelComponent: FuturePanel,
    meshComponent: Window,
  },
  door: {
    id: "door",
    label: "Door",
    tagline: "Contact & connect",
    glowColor: "#d4a853",
    // +X short wall; geometry is real meters (no squash scale)
    position: [ROOM_HALF_W - 0.04, DOOR_HEIGHT / 2, DOOR_OFFSET_Z],
    rotation: [0, -Math.PI / 2, 0],
    // Depth covers thicker slab + protruding knob (DOOR_WIDTH/HEIGHT unchanged for wall cutout)
    hitBox: [DOOR_WIDTH + 0.12, DOOR_HEIGHT + 0.1, 0.42],
    panelKey: "contact",
    panelComponent: ContactPanel,
    meshComponent: Door,
  },
  "server-rack": {
    id: "server-rack",
    label: "Server Rack",
    tagline: "Infrastructure & deploy",
    glowColor: "#6c8cff",
    // −X wall, −Z of centered timeline
    position: [-ROOM_HALF_W + WALL_FLUSH, 0.5, -1.85],
    rotation: [0, Math.PI / 2, 0],
    hitBox: [0.4, 1.05, 0.45],
    panelKey: "infrastructure",
    panelComponent: InfrastructurePanel,
    meshComponent: ServerRack,
  },
  "filing-cabinet": {
    id: "filing-cabinet",
    label: "Filing Cabinet",
    tagline: "Documents & resume",
    glowColor: "#c9beb0",
    // −X wall, +Z corner — clear of nudged bookshelf
    position: [-ROOM_HALF_W + 0.28, 0.55, 2.85],
    rotation: [0, Math.PI / 2, 0],
    hitBox: [0.65, 1.2, 0.55],
    panelKey: "documents",
    panelComponent: DocumentsPanel,
    meshComponent: FilingCabinet,
  },
  "trophy-shelf": {
    id: "trophy-shelf",
    label: "Trophy Shelf",
    tagline: "Achievements & milestones",
    glowColor: "#d4a853",
    // −Z wall, left of window; clear of corner safe + desk
    position: [-2.95, 1.65, -ROOM_HALF_D + WALL_FLUSH],
    rotation: [0, 0, 0],
    hitBox: [0.85, 0.55, 0.32],
    panelKey: "achievements",
    panelComponent: AchievementsPanel,
    meshComponent: TrophyShelf,
  },
};

export function getRoomObject(id: RoomObjectId): RoomObjectDefinition {
  return ROOM_OBJECTS[id];
}

export function getAllRoomObjects(): RoomObjectDefinition[] {
  return ROOM_OBJECT_IDS.map((id) => ROOM_OBJECTS[id]);
}

export function getRoomObjectByPanelKey(
  panelKey: RoomObjectDefinition["panelKey"],
): RoomObjectDefinition | undefined {
  return getAllRoomObjects().find((object) => object.panelKey === panelKey);
}
