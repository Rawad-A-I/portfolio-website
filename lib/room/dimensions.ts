/** Shared room shell metrics (meters). Rectangle: wider than deep. */
export const ROOM_WIDTH = 9;
export const ROOM_DEPTH = 7;
export const ROOM_HEIGHT = 3.5;
export const WALL_THICKNESS = 0.15;

export const ROOM_HALF_W = ROOM_WIDTH / 2;
export const ROOM_HALF_D = ROOM_DEPTH / 2;

/** Window on −Z (long) wall — ~⅓ of that wall’s width, centered. */
export const WINDOW_WIDTH = 3;
export const WINDOW_HEIGHT = 2;
export const WINDOW_CENTER_Y = 1.85;
export const WINDOW_FRAME = 0.1;

/** Door on +X (short) wall — realistic single door. */
export const DOOR_WIDTH = 0.95;
export const DOOR_HEIGHT = 2.1;
/** Offset along +X wall (Z). Negative = toward back of room. */
export const DOOR_OFFSET_Z = -1.35;

export const WINDOW_SILL_Y = WINDOW_CENTER_Y - WINDOW_HEIGHT / 2;
export const WINDOW_TOP_Y = WINDOW_CENTER_Y + WINDOW_HEIGHT / 2;

/** Desk top (meters) — long axis along X when rotation Y = 0. */
export const DESK_TOP_W = 2.05;
export const DESK_TOP_D = 0.95;

/** Experience Wall on −X (short) wall — ~⅓ of wall depth, gallery grid. */
export const TIMELINE_WALL_WIDTH = ROOM_DEPTH / 3;
export const TIMELINE_WALL_HEIGHT = 1.2;
