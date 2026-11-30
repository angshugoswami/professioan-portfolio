"use client";

import { m, useScroll } from "framer-motion";

/** Flat lime progress rule tied directly to scroll (no spring, per tese motion rules). */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <m.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-lime"
    />
  );
}
