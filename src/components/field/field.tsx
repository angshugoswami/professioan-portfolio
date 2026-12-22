"use client";

import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef } from "react";
import { useDeviceTier } from "@/lib/hooks";

const FieldScene = dynamic(() => import("./field-scene"), { ssr: false });

/** A wave of lime dots behind the contact section. Nothing is drawn without WebGL. */
export function Field() {
  const tier = useDeviceTier();
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { margin: "200px" });
  return (
    <div
      ref={ref}
      aria-hidden
      className="field pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
    >
      {tier !== "none" && visible && (
        <div className="absolute inset-0 animate-[fade-in_1200ms_var(--ease-enter)_both]">
          <FieldScene tier={tier} visible={visible} />
        </div>
      )}
    </div>
  );
}
