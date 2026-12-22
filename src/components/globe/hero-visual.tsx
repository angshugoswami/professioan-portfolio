"use client";

import { m, type MotionValue, useTransform } from "framer-motion";
import { type ReactNode, useRef } from "react";
import { usePointer } from "@/components/ui/motion";
import { Globe } from "./globe";

/** A card floating in front of the globe. Deeper cards move further with the pointer. */
function Card({
  children,
  depth,
  x,
  y,
  className,
  delay,
}: {
  children: ReactNode;
  depth: number;
  x: MotionValue<number>;
  y: MotionValue<number>;
  className: string;
  delay: number;
}) {
  const transform = useTransform(
    () =>
      `translate3d(${x.get() * depth}px, ${y.get() * depth}px, ${depth}px) rotateY(${x.get() * 12}deg) rotateX(${y.get() * -12}deg)`,
  );
  return (
    <m.div className={`absolute ${className}`} style={{ transform }}>
      <div className="hero-card" style={{ animationDelay: `${delay}ms` }}>
        <div className="hero-card-bob" style={{ animationDelay: `${-delay * 4}ms` }}>
          {children}
        </div>
      </div>
    </m.div>
  );
}

/* Labels are from the CV: the tese.io role and the Helixa project. */
export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);
  const { x, y } = usePointer(ref);
  const spin = useTransform(
    () => `rotateY(${x.get() * 10}deg) rotateX(${y.get() * -8}deg)`,
  );

  return (
    <div ref={ref} aria-hidden className="relative [perspective:1200px]">
      <m.div style={{ transform: spin, transformStyle: "preserve-3d" }}>
        <Globe />

        <Card depth={70} x={x} y={y} delay={500} className="top-[8%] -left-2 sm:left-0">
          <div className="mock shadow-float w-40 sm:w-48">
            <div className="mock-bar">Integrations</div>
            <ul className="divide-y divide-rule">
              {["REST API", "MCP, OAuth 2.1"].map((t) => (
                <li key={t} className="flex items-center justify-between px-3 py-2">
                  <span className="font-medium">{t}</span>
                  <span className="size-1.5 rounded-full bg-ok" />
                </li>
              ))}
            </ul>
          </div>
        </Card>

        <Card depth={110} x={x} y={y} delay={650} className="right-0 bottom-[16%]">
          <div className="mock shadow-float flex items-center gap-3 px-3 py-2.5">
            <span className="grid size-7 place-items-center rounded-full bg-lime">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2.5 6.2 5 8.5l4.5-5"
                  stroke="#000"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span>
              <span className="block font-semibold">Human approval</span>
              <span className="block text-[0.65rem] text-muted">Every write action</span>
            </span>
          </div>
        </Card>

        <Card
          depth={50}
          x={x}
          y={y}
          delay={800}
          className="bottom-[2%] left-[10%] hidden sm:block"
        >
          <div className="mock shadow-float px-3 py-2.5">
            <p className="text-[0.65rem] text-muted">Client onboarding</p>
            <p className="font-semibold">Tenant, users and roles</p>
            <div className="mt-2 flex gap-1">
              {[1, 1, 1, 0, 0].map((on, i) => (
                <i
                  key={i}
                  className={`h-1 w-6 rounded-full ${on ? "bg-lime-deep" : "bg-rule"}`}
                />
              ))}
            </div>
          </div>
        </Card>
      </m.div>
    </div>
  );
}
