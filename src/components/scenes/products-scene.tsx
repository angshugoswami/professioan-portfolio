"use client";

import { m, useTransform } from "framer-motion";
import { useRef } from "react";
import { usePointer, useSettle } from "@/components/ui/motion";

/* Product areas named in the TGB Infotech role in the CV. Contents are placeholders. */
function Dashboard() {
  return (
    <div className="mock h-full">
      <div className="mock-bar">ESG reporting</div>
      <div className="space-y-3 p-3">
        <div className="grid grid-cols-3 gap-2">
          {[0, 1, 2].map((i) => (
            <div key={i} className="rounded-md border border-rule p-2">
              <i className="mock-line block w-3/5" />
              <i className="mock-line mt-2 block h-2 w-2/5 bg-ink/70" />
            </div>
          ))}
        </div>
        <div className="flex h-20 items-end gap-1.5 rounded-md border border-rule p-2">
          {[40, 62, 48, 75, 58, 88, 66, 80].map((h, i) => (
            <i
              key={i}
              className="flex-1 rounded-sm bg-ink/80"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex justify-between border-b border-rule pb-1.5">
            <i className="mock-line block w-2/5" />
            <i className="mock-line block w-1/6" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Learning() {
  return (
    <div className="mock h-full">
      <div className="mock-bar">Learning platform</div>
      <div className="space-y-2.5 p-3">
        {[72, 45, 90, 30].map((p, i) => (
          <div key={i} className="rounded-md border border-rule p-2">
            <i className="mock-line block w-1/2" />
            <div className="mt-2 h-1 rounded-full bg-rule">
              <div
                className="h-full rounded-full bg-lime-deep"
                style={{ width: `${p}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Streaming() {
  return (
    <div className="mock h-full">
      <div className="mock-bar">Streaming</div>
      <div className="grid grid-cols-2 gap-2 p-3">
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <div
            key={i}
            className="grid aspect-video place-items-center rounded-md bg-surface"
          >
            <svg width="12" height="12" viewBox="0 0 12 12">
              <path d="M3 2v8l7-4z" fill="#000" opacity="0.6" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Three product screens fanned out (the "card fan" template). The fan closes
 * up slightly as it scrolls into place.
 */
export function ProductsScene() {
  const ref = useRef<HTMLDivElement>(null);
  const settle = useSettle(ref);
  const spread = useTransform(() => 1 - (1 - settle.get()) * 0.8);
  const fan = (dir: number) =>
    `translateX(${dir * 58 * spread.get()}%) translateZ(-120px) rotateY(${dir * -10}deg)`;
  const left = useTransform(() => fan(-1));
  const right = useTransform(() => fan(1));
  const pointer = usePointer(ref);
  const tilt = useTransform(
    () =>
      `rotateX(${10 + (1 - settle.get()) * 16 - pointer.y.get() * 10}deg) rotateY(${pointer.x.get() * 16}deg) translateZ(${(1 - settle.get()) * -100}px)`,
  );

  return (
    <div ref={ref} aria-hidden className="scene">
      <m.div
        className="scene-object relative mx-auto w-[56%] min-w-[13rem]"
        style={{ transform: tilt }}
      >
        <m.div className="scene-object absolute inset-0" style={{ transform: left }}>
          <Learning />
        </m.div>
        <m.div className="scene-object absolute inset-0" style={{ transform: right }}>
          <Streaming />
        </m.div>
        <div className="scene-object relative" style={{ transform: "translateZ(40px)" }}>
          <Dashboard />
        </div>
      </m.div>
    </div>
  );
}
