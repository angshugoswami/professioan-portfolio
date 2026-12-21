"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";

export function useMediaQuery(query: string) {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mq = window.matchMedia(query);
      mq.addEventListener("change", onChange);
      return () => mq.removeEventListener("change", onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");

/**
 * none:  no usable WebGL, or not checked yet. Show the SVG version.
 * still: reduced motion. Shapes change between chapters without animating.
 * low:   phones and low-power devices. Fewer, simpler beads.
 * high:  full scene.
 */
export type Tier = "none" | "still" | "low" | "high";

function detectTier(): Tier {
  // A "major performance caveat" means software rendering: too slow for this scene.
  const gl = document
    .createElement("canvas")
    .getContext("webgl2", { failIfMajorPerformanceCaveat: true });
  if (!gl) return "none";
  gl.getExtension("WEBGL_lose_context")?.loseContext();

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "still";

  const device = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const lowPower =
    window.matchMedia("(max-width: 767px), (pointer: coarse)").matches ||
    (device.hardwareConcurrency ?? 8) <= 4 ||
    (device.deviceMemory ?? 8) <= 4 ||
    Boolean(device.connection?.saveData);
  return lowPower ? "low" : "high";
}

/** Resolves after the page has loaded and gone idle, so 3D never delays first paint. */
export function useDeviceTier() {
  const [tier, setTier] = useState<Tier>("none");
  const reduced = useReducedMotion();

  useEffect(() => {
    let idle = 0;
    let timer = 0;
    const check = () => setTier(detectTier());
    const schedule = () => {
      if ("requestIdleCallback" in window) {
        idle = window.requestIdleCallback(check, { timeout: 2000 });
      } else {
        timer = globalThis.setTimeout(check, 300) as unknown as number;
      }
    };
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      if (idle) window.cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, [reduced]);

  return tier;
}
