"use client";

import { m } from "framer-motion";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel distance in px. */
  y?: number;
  as?: "div" | "li" | "article";
};

const components = { div: m.div, li: m.li, article: m.article };

/** tese "settle" reveal: 500ms, cubic-bezier(0.16, 1, 0.3, 1), no spring. */
export function Reveal({ delay = 0, y = 16, as = "div", className, children }: RevealProps) {
  const Component = components[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </Component>
  );
}
