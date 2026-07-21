"use client";

import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef } from "react";

const MIN_PITCH = -0.45;
const MAX_PITCH = 0.35;
const ROTATE_SPEED = 0.003;
const KEY_ROTATE_SPEED = 0.04;

export function RoomControls() {
  const gl = useThree((state) => state.gl);
  const invalidate = useThree((state) => state.invalidate);
  const yaw = useRef(0);
  const pitch = useRef(0);
  const dragging = useRef(false);
  const lastPointer = useRef({ x: 0, y: 0 });
  const activePointerId = useRef<number | null>(null);

  useFrame((state) => {
    state.camera.rotation.order = "YXZ";
    state.camera.rotation.y = yaw.current;
    state.camera.rotation.x = pitch.current;
  });

  useEffect(() => {
    const rotateByDelta = (deltaX: number, deltaY: number) => {
      yaw.current -= deltaX * ROTATE_SPEED;
      pitch.current = Math.max(
        MIN_PITCH,
        Math.min(MAX_PITCH, pitch.current - deltaY * ROTATE_SPEED),
      );
      invalidate();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging.current = true;
      activePointerId.current = event.pointerId;
      lastPointer.current = { x: event.clientX, y: event.clientY };
      gl.domElement.setPointerCapture?.(event.pointerId);
    };

    const endDrag = (event: PointerEvent) => {
      if (
        activePointerId.current !== null &&
        event.pointerId !== activePointerId.current
      ) {
        return;
      }
      dragging.current = false;
      activePointerId.current = null;
      if (gl.domElement.hasPointerCapture?.(event.pointerId)) {
        gl.domElement.releasePointerCapture(event.pointerId);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging.current || event.pointerId !== activePointerId.current) return;

      const deltaX = event.clientX - lastPointer.current.x;
      const deltaY = event.clientY - lastPointer.current.y;
      lastPointer.current = { x: event.clientX, y: event.clientY };
      rotateByDelta(deltaX, deltaY);
    };

    const onTouchStart = (event: TouchEvent) => {
      if (event.touches.length !== 1) return;
      event.preventDefault();
      dragging.current = true;
      lastPointer.current = {
        x: event.touches[0].clientX,
        y: event.touches[0].clientY,
      };
    };

    const onTouchMove = (event: TouchEvent) => {
      if (!dragging.current || event.touches.length !== 1) return;
      event.preventDefault();

      const touch = event.touches[0];
      const deltaX = touch.clientX - lastPointer.current.x;
      const deltaY = touch.clientY - lastPointer.current.y;
      lastPointer.current = { x: touch.clientX, y: touch.clientY };
      rotateByDelta(deltaX, deltaY);
    };

    const onTouchEnd = () => {
      dragging.current = false;
    };

    const onKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowLeft":
          yaw.current += KEY_ROTATE_SPEED;
          break;
        case "ArrowRight":
          yaw.current -= KEY_ROTATE_SPEED;
          break;
        case "ArrowUp":
          pitch.current = Math.max(MIN_PITCH, pitch.current - KEY_ROTATE_SPEED);
          break;
        case "ArrowDown":
          pitch.current = Math.min(MAX_PITCH, pitch.current + KEY_ROTATE_SPEED);
          break;
        default:
          return;
      }

      event.preventDefault();
      invalidate();
    };

    const canvas = gl.domElement;

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointercancel", endDrag);
    canvas.addEventListener("pointerleave", endDrag);
    canvas.addEventListener("touchstart", onTouchStart, { passive: false });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd);
    canvas.addEventListener("touchcancel", onTouchEnd);
    window.addEventListener("keydown", onKeyDown);

    return () => {
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointerup", endDrag);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointercancel", endDrag);
      canvas.removeEventListener("pointerleave", endDrag);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      canvas.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [gl, invalidate]);

  return null;
}
