"use client";

import { useRef, useState, type MouseEvent, type PointerEvent } from "react";

const START_DISTANCE = 6;
const SWIPE_RATIO = 0.15;

type SwipeDragOptions = {
  onSwipe: (direction: 1 | -1) => void;
};

type DragStart = { x: number; y: number; id: number; width: number };

export function useSwipeDrag({ onSwipe }: SwipeDragOptions) {
  const [offset, setOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const start = useRef<DragStart | null>(null);
  const moved = useRef(false);

  const reset = () => {
    start.current = null;
    setDragging(false);
    setOffset(0);
  };

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return;
    moved.current = false;
    start.current = {
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
      width: event.currentTarget.offsetWidth,
    };
  };

  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const origin = start.current;
    if (!origin || origin.id !== event.pointerId) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;

    if (!dragging) {
      if (Math.abs(dx) < START_DISTANCE || Math.abs(dx) < Math.abs(dy)) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      moved.current = true;
      setDragging(true);
    }

    setOffset(dx);
  };

  const onPointerUp = (event: PointerEvent<HTMLElement>) => {
    const origin = start.current;
    if (!origin || origin.id !== event.pointerId) return;
    const dx = event.clientX - origin.x;
    if (dragging && Math.abs(dx) > origin.width * SWIPE_RATIO) onSwipe(dx < 0 ? 1 : -1);
    reset();
  };

  const onClickCapture = (event: MouseEvent<HTMLElement>) => {
    if (!moved.current) return;
    event.preventDefault();
    event.stopPropagation();
    moved.current = false;
  };

  return {
    offset,
    dragging,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel: reset,
      onClickCapture,
      onDragStart: (event: MouseEvent<HTMLElement>) => event.preventDefault(),
    },
  };
}
