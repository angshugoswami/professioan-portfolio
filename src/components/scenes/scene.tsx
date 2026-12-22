"use client";

import { m, useTransform } from "framer-motion";
import { type ReactNode, useRef } from "react";
import { usePointer, useSettle } from "@/components/ui/motion";

/**
 * A presentation scene: one object, tilted, on the surface colour. The tilt
 * eases from deeper to its resting angle as the scene scrolls in, and leans
 * a little towards the pointer.
 */
export function Scene({
  children,
  rest = [10, -14],
  className = "",
}: {
  children: ReactNode;
  rest?: [number, number];
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const settle = useSettle(ref);
  const pointer = usePointer(ref);
  const transform = useTransform(() => {
    const left = 1 - settle.get();
    const rx = rest[0] + left * 14 - pointer.y.get() * 10;
    const ry = rest[1] - left * 16 + pointer.x.get() * 14;
    return `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(${left * -120}px)`;
  });
  return (
    <div ref={ref} aria-hidden className={`scene ${className}`}>
      <m.div className="scene-object" style={{ transform }}>
        {children}
      </m.div>
    </div>
  );
}

/** A card that floats above a scene's main object, at the given depth. */
export function Float({
  children,
  depth = 60,
  className = "",
}: {
  children: ReactNode;
  depth?: number;
  className?: string;
}) {
  return (
    <div
      className={`float-card absolute ${className}`}
      style={{ transform: `translateZ(${depth}px)` }}
    >
      {children}
    </div>
  );
}
