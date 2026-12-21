"use client";

import dynamic from "next/dynamic";
import type { ReactNode } from "react";
import { useDeviceTier } from "@/lib/hooks";

const Scene = dynamic(() => import("./scene"), { ssr: false });

/** Fixed behind the page. `children` is the SVG shown until, or instead of, WebGL. */
export function Backdrop({ children }: { children: ReactNode }) {
  const tier = useDeviceTier();
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10">
      {children}
      {tier !== "none" && (
        <div className="fade-in absolute inset-0">
          <Scene tier={tier} />
        </div>
      )}
    </div>
  );
}
