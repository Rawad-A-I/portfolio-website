import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import type { RoomObjectPanelKey } from "./types";

function panel<T extends ComponentType>(
  loader: () => Promise<{ [key: string]: T }>,
  exportName: string,
) {
  return dynamic(() => loader().then((mod) => ({ default: mod[exportName] as T })));
}

export const LAZY_PANELS: Partial<Record<RoomObjectPanelKey, ComponentType>> = {
  identity: panel(() => import("@/components/room/panels/DeskPanel"), "DeskPanel"),
  projects: panel(() => import("@/components/room/panels/ProjectsPanel"), "ProjectsPanel"),
  education: panel(() => import("@/components/room/panels/EducationPanel"), "EducationPanel"),
  experience: panel(() => import("@/components/room/panels/ExperiencePanel"), "ExperiencePanel"),
  skills: panel(() => import("@/components/room/panels/SkillsPanel"), "SkillsPanel"),
  security: panel(() => import("@/components/room/panels/SecurityPanel"), "SecurityPanel"),
  future: panel(() => import("@/components/room/panels/FuturePanel"), "FuturePanel"),
  contact: panel(() => import("@/components/room/panels/ContactPanel"), "ContactPanel"),
  infrastructure: panel(
    () => import("@/components/room/panels/InfrastructurePanel"),
    "InfrastructurePanel",
  ),
  documents: panel(() => import("@/components/room/panels/DocumentsPanel"), "DocumentsPanel"),
  achievements: panel(
    () => import("@/components/room/panels/AchievementsPanel"),
    "AchievementsPanel",
  ),
};

export function getLazyPanel(panelKey: RoomObjectPanelKey): ComponentType | undefined {
  return LAZY_PANELS[panelKey];
}
