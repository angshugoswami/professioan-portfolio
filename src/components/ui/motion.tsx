"use client";

import {
  domAnimation,
  LazyMotion,
  m,
  type MotionValue,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import Lenis from "lenis";
import { type ReactNode, type RefObject, useEffect, useRef } from "react";
import { useMediaQuery, useReducedMotion } from "@/lib/hooks";

/** Easing curves from the tese.io motion tokens. */
export const ease = {
  standard: [0.2, 0, 0, 1],
  enter: [0, 0, 0.38, 0.9],
} as const;

/** Framer Motion's features, plus eased wheel scrolling. Touch scrolling stays native. */
export function MotionProvider({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const lenis = new Lenis({ autoRaf: true, anchors: { offset: -96 }, lerp: 0.12 });
    return () => lenis.destroy();
  }, [reduced]);

  return (
    <LazyMotion features={domAnimation} strict>
      {children}
    </LazyMotion>
  );
}

const enter = {
  /* Rises into place. */
  rise: { opacity: 0, y: 16 },
  /* Swings up from below, like a page turning towards you. */
  flip: { opacity: 0, y: 24, rotateX: -55, transformPerspective: 900 },
  /* Tilted back and lower, then laid down in place, like a dealt card. */
  deal: { opacity: 0, y: 48, z: -80, rotateX: 32, transformPerspective: 1100 },
};

/**
 * Settles content into place the first time it is seen, once. With reduced
 * motion only a short fade remains.
 */
export function Reveal({
  children,
  index = 0,
  className = "",
  as = "div",
  variant = "rise",
}: {
  children: ReactNode;
  /** Position in a group, for a short stagger. */
  index?: number;
  className?: string;
  as?: "div" | "li";
  variant?: keyof typeof enter;
}) {
  const reduced = useReducedMotion();
  const Tag = as === "li" ? m.li : m.div;
  const slow = variant !== "rise";
  return (
    <Tag
      className={`reveal ${variant === "flip" ? "origin-bottom" : ""} ${className}`}
      initial={reduced ? { opacity: 0 } : enter[variant]}
      whileInView={{ opacity: 1, y: 0, z: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={
        reduced
          ? { duration: 0.12, ease: "linear" }
          : {
              duration: slow ? 0.8 : 0.5,
              delay: Math.min(index * (slow ? 0.07 : 0.025), 0.35),
              ease: slow ? ease.standard : ease.enter,
            }
      }
    >
      {children}
    </Tag>
  );
}

/**
 * The pointer's position over an element, from -0.5 to 0.5 on each axis,
 * eased with a spring. Stays at 0 on touch screens and with reduced motion.
 */
export function usePointer(ref: RefObject<HTMLElement | null>) {
  const fine = useMediaQuery("(hover: hover) and (pointer: fine)");
  const reduced = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spring = { stiffness: 120, damping: 20, mass: 0.6 };
  const x = useSpring(rawX, spring);
  const y = useSpring(rawY, spring);

  useEffect(() => {
    const el = ref.current;
    if (!el || !fine || reduced) return;
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      rawX.set((e.clientX - r.left) / r.width - 0.5);
      rawY.set((e.clientY - r.top) / r.height - 0.5);
    };
    const leave = () => {
      rawX.set(0);
      rawY.set(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, [ref, fine, reduced, rawX, rawY]);

  return { x, y };
}

/** Tilts its content towards the pointer, a few degrees at most. */
export function Tilt({
  children,
  max = 6,
  className = "",
}: {
  children: ReactNode;
  max?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { x, y } = usePointer(ref);
  const rotateY = useTransform(x, (v) => v * max * 2);
  const rotateX = useTransform(y, (v) => v * -max * 2);
  return (
    <m.div
      ref={ref}
      className={`tilt ${className}`}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
    >
      {children}
    </m.div>
  );
}

/** Scroll progress of an element through the viewport, from entering to centred. */
export function useSettle(ref: RefObject<HTMLElement | null>): MotionValue<number> {
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  return useTransform(scrollYProgress, [0, 1], [0, 1], { clamp: true });
}
