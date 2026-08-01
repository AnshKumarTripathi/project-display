"use client";

import { useEffect, useRef, type RefObject } from "react";

const WHEEL_BOOST_FACTOR = 1.1;
const MAX_SPEED = 3.5;
const DECAY_RATE = 0.96;
const DECAY_IDLE_MS = 180;
const SMOOTHING = 0.14;

export function useMarqueeScrollBoost(enabled = true): RefObject<number> {
  const speedRef = useRef(1);
  const targetRef = useRef(1);
  const lastWheelRef = useRef(0);

  useEffect(() => {
    if (!enabled) {
      speedRef.current = 1;
      targetRef.current = 1;
      return;
    }

    let frameId = 0;

    function tick() {
      if (Date.now() - lastWheelRef.current > DECAY_IDLE_MS) {
        targetRef.current = Math.max(1, targetRef.current * DECAY_RATE);
      }

      speedRef.current += (targetRef.current - speedRef.current) * SMOOTHING;

      if (speedRef.current < 1.005) {
        speedRef.current = 1;
        targetRef.current = 1;
      }

      frameId = window.requestAnimationFrame(tick);
    }

    frameId = window.requestAnimationFrame(tick);

    function onWheel(event: WheelEvent) {
      if (document.body.style.overflow === "hidden") return;

      event.preventDefault();
      lastWheelRef.current = Date.now();
      targetRef.current = Math.min(targetRef.current * WHEEL_BOOST_FACTOR, MAX_SPEED);
    }

    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener("wheel", onWheel);
    };
  }, [enabled]);

  return speedRef;
}
