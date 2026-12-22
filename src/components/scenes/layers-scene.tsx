"use client";

import { m, useTransform } from "framer-motion";
import { useRef } from "react";
import { usePointer, useSettle } from "@/components/ui/motion";

/**
 * An architecture drawn as stacked layers (the "map layer stack" template).
 * The layers move apart as the scene scrolls in, to show how they combine.
 */
export function LayersScene({ layers, gate }: { layers: string[]; gate?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const settle = useSettle(ref);
  const pointer = usePointer(ref);
  const gap = useTransform(() => `${8 + settle.get() * 56}px`);
  const transform = useTransform(
    () =>
      `rotateX(${56 - pointer.y.get() * 16}deg) rotateZ(${-34 + pointer.x.get() * 20 - (1 - settle.get()) * 30}deg)`,
  );

  return (
    <div
      ref={ref}
      aria-hidden
      className="scene grid min-h-[26rem] place-items-center sm:min-h-[32rem]"
    >
      <m.div
        className="scene-object relative h-36 w-[min(78%,22rem)] sm:h-44"
        style={{ "--gap": gap, transform } as never}
      >
        {layers.map((name, i) => (
          <div
            key={name}
            className={`absolute inset-0 flex items-end rounded-xl border bg-paper p-3 text-[0.8rem] font-semibold sm:text-sm ${
              name === gate ? "border-olive" : "border-rule"
            }`}
            style={{
              transform: `translateZ(calc(${(layers.length - 1) / 2 - i} * var(--gap)))`,
            }}
          >
            <span className="flex items-center gap-2">
              <span
                className={`size-2 rounded-full ${name === gate ? "bg-lime" : "bg-ink/70"}`}
              />
              {name}
            </span>
            {/* Where the shaft passes through this layer */}
            <span className="absolute top-1/2 -left-6 h-px w-6 bg-ink/30" />
            <span className="absolute top-3 right-3 left-3 flex gap-1.5">
              <i className="mock-line block w-1/4" />
              <i className="mock-line block w-1/6" />
            </span>
          </div>
        ))}
        {/* A shaft through every layer, and a request travelling down it */}
        <span
          className="absolute top-1/2 -left-6 w-px origin-top bg-ink/30"
          style={{
            height: `calc(${layers.length - 1} * var(--gap))`,
            transform: `translateZ(calc(${(layers.length - 1) / 2} * var(--gap))) rotateX(-90deg)`,
          }}
        />
        <span
          className="layer-pulse absolute top-1/2 -left-6 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-lime"
          style={{ "--top": (layers.length - 1) / 2 } as never}
        />
      </m.div>
    </div>
  );
}
