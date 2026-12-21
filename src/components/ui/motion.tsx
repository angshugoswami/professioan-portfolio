"use client";

import { domAnimation, LazyMotion, m } from "framer-motion";
import Lenis from "lenis";
import { type ReactNode, useEffect } from "react";
import { useReducedMotion } from "@/lib/hooks";

/** Framer Motion's features, plus eased wheel scrolling. Touch scrolling stays native. */
export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, anchors: true, lerp: 0.085 });
    return () => lenis.destroy();
  }, [reduced]);

  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

/** Eases content in the first time it is seen. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <m.div
      className={`reveal ${className}`}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </m.div>
  );
}
