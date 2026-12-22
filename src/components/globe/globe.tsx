"use client";

import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { useDeviceTier } from "@/lib/hooks";
import { StillGlobe } from "./still-globe";

const GlobeScene = dynamic(() => import("./globe-scene"), { ssr: false });

/** The hero's 3D globe. Loads after the page is idle; the SVG shows until then. */
export function Globe() {
  const tier = useDeviceTier();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref);
  return (
    <div ref={ref} aria-hidden className="relative aspect-square w-full">
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${tier !== "none" ? "opacity-0" : ""}`}
      >
        <StillGlobe />
      </div>
      {tier !== "none" && (
        <div className="absolute inset-0 animate-[fade-in_500ms_var(--ease-enter)_both]">
          <GlobeScene tier={tier} visible={visible} />
        </div>
      )}
    </div>
  );
}
