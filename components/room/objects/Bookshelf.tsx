"use client";

import type { RoomObjectMeshProps } from "@/lib/room/types";
import { InteractiveObject } from "../interactions/InteractiveObject";

const WOOD_SHELF = "#7a5c2e";
const WOOD_DARK = "#5c4520";
const WOOD_BACK = "#6b4f2a";

const BOOK_COLORS = [
  "#6b2d3c",
  "#2a3d5c",
  "#3d5c3a",
  "#8b6914",
  "#4a3820",
  "#5c4a6b",
  "#7a4a2a",
  "#2e4a4a",
] as const;

const SHELF_COUNT = 3;
const SHELF_WIDTH = 0.88;
const SHELF_DEPTH = 0.22;
const SHELF_THICKNESS = 0.035;
const SHELF_SPACING = 0.32;
const BASE_Y = -0.42;

type BookSpec = {
  shelf: number;
  x: number;
  height: number;
  width: number;
  depth: number;
  tilt: number;
  color: string;
};

const BOOKS: BookSpec[] = [
  { shelf: 0, x: -0.3, height: 0.2, width: 0.07, depth: 0.16, tilt: 0.04, color: BOOK_COLORS[0] },
  { shelf: 0, x: -0.18, height: 0.22, width: 0.05, depth: 0.15, tilt: -0.02, color: BOOK_COLORS[1] },
  { shelf: 0, x: -0.06, height: 0.18, width: 0.06, depth: 0.14, tilt: 0.03, color: BOOK_COLORS[2] },
  { shelf: 0, x: 0.08, height: 0.21, width: 0.055, depth: 0.16, tilt: -0.05, color: BOOK_COLORS[3] },
  { shelf: 0, x: 0.2, height: 0.19, width: 0.065, depth: 0.15, tilt: 0.02, color: BOOK_COLORS[4] },
  { shelf: 0, x: 0.32, height: 0.17, width: 0.05, depth: 0.13, tilt: 0.06, color: BOOK_COLORS[5] },
  { shelf: 1, x: -0.28, height: 0.19, width: 0.06, depth: 0.15, tilt: -0.03, color: BOOK_COLORS[6] },
  { shelf: 1, x: -0.12, height: 0.21, width: 0.055, depth: 0.16, tilt: 0.04, color: BOOK_COLORS[1] },
  { shelf: 1, x: 0.02, height: 0.18, width: 0.07, depth: 0.14, tilt: -0.02, color: BOOK_COLORS[2] },
  { shelf: 1, x: 0.18, height: 0.2, width: 0.05, depth: 0.15, tilt: 0.05, color: BOOK_COLORS[0] },
  { shelf: 1, x: 0.3, height: 0.16, width: 0.06, depth: 0.13, tilt: -0.04, color: BOOK_COLORS[7] },
  { shelf: 2, x: -0.22, height: 0.17, width: 0.055, depth: 0.14, tilt: 0.03, color: BOOK_COLORS[3] },
  { shelf: 2, x: -0.06, height: 0.19, width: 0.06, depth: 0.15, tilt: -0.03, color: BOOK_COLORS[5] },
  { shelf: 2, x: 0.1, height: 0.15, width: 0.05, depth: 0.12, tilt: 0.02, color: BOOK_COLORS[4] },
  { shelf: 2, x: 0.24, height: 0.18, width: 0.065, depth: 0.14, tilt: -0.05, color: BOOK_COLORS[6] },
];

function shelfY(index: number) {
  return BASE_Y + index * SHELF_SPACING;
}

export function Bookshelf({ object, onSelect, isActive }: RoomObjectMeshProps) {
  const glowColor = object.glowColor;

  return (
    <InteractiveObject
      object={object}
      onSelect={onSelect}
      isActive={isActive}
    >
      {({ hovered, isActive: active }) => {
        const glow = hovered ? 0.5 : active ? 0.22 : 0.06;

        return (
          <group>
            <mesh position={[0, 0, -SHELF_DEPTH / 2 - 0.01]}>
              <boxGeometry args={[SHELF_WIDTH + 0.06, SHELF_SPACING * 2 + 0.28, 0.02]} />
              <meshStandardMaterial color={WOOD_BACK} roughness={0.9} />
            </mesh>

            <mesh position={[-SHELF_WIDTH / 2 - 0.02, 0, 0]}>
              <boxGeometry args={[0.03, SHELF_SPACING * 2 + 0.28, SHELF_DEPTH + 0.04]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
            </mesh>
            <mesh position={[SHELF_WIDTH / 2 + 0.02, 0, 0]}>
              <boxGeometry args={[0.03, SHELF_SPACING * 2 + 0.28, SHELF_DEPTH + 0.04]} />
              <meshStandardMaterial color={WOOD_DARK} roughness={0.88} />
            </mesh>

            {Array.from({ length: SHELF_COUNT }, (_, index) => (
              <mesh key={index} position={[0, shelfY(index), 0]}>
                <boxGeometry args={[SHELF_WIDTH, SHELF_THICKNESS, SHELF_DEPTH]} />
                <meshStandardMaterial
                  color={WOOD_SHELF}
                  emissive={glowColor}
                  emissiveIntensity={glow * 0.25}
                  roughness={0.82}
                  metalness={0.04}
                />
              </mesh>
            ))}

            {BOOKS.map((book, index) => {
              const y = shelfY(book.shelf) + SHELF_THICKNESS / 2 + book.height / 2;

              return (
                <mesh
                  key={index}
                  position={[book.x, y, 0.02]}
                  rotation={[0, book.tilt, 0]}
                >
                  <boxGeometry args={[book.width, book.height, book.depth]} />
                  <meshStandardMaterial
                    color={book.color}
                    emissive={glowColor}
                    emissiveIntensity={glow * 0.18}
                    roughness={0.75}
                    metalness={0.05}
                  />
                </mesh>
              );
            })}
          </group>
        );
      }}
    </InteractiveObject>
  );
}
