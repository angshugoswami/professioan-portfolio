"use client";

import { AnimatePresence, m } from "framer-motion";
import { useId, useRef, useState } from "react";

import type { SkillGroup } from "@/data/types";
import { cn } from "@/lib/utils";

/** Accessible tablist (WAI-ARIA tabs pattern with roving arrow-key focus). */
export function SkillsExplorer({ groups }: { groups: SkillGroup[] }) {
  const [activeId, setActiveId] = useState(groups[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const active = groups.find((g) => g.id === activeId) ?? groups[0];

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const keys: Record<string, number> = {
      ArrowRight: (index + 1) % groups.length,
      ArrowDown: (index + 1) % groups.length,
      ArrowLeft: (index - 1 + groups.length) % groups.length,
      ArrowUp: (index - 1 + groups.length) % groups.length,
      Home: 0,
      End: groups.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = keys[e.key];
    setActiveId(groups[next].id);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[17rem_1fr] lg:gap-8">
      <div
        role="tablist"
        aria-label="Skill categories"
        className="-mx-1 flex [scrollbar-width:none] gap-1 overflow-x-auto px-1 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0"
      >
        {groups.map((g, i) => {
          const selected = g.id === activeId;
          return (
            <button
              key={g.id}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              role="tab"
              id={`${uid}-tab-${g.id}`}
              aria-selected={selected}
              aria-controls={`${uid}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveId(g.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "flex min-h-12 shrink-0 items-center justify-between gap-4 rounded-[8px] border px-4 text-left text-sm font-medium transition-colors duration-[400ms] ease-power2",
                selected
                  ? "border-transparent bg-inverse text-on-inverse"
                  : "border-border text-muted hover:border-fg hover:text-fg",
              )}
            >
              {g.label}
              <span className={cn("hidden text-micro tabular-nums lg:inline", !selected && "text-accent")}>
                {String(g.skills.length).padStart(2, "0")}
              </span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${uid}-panel`}
        aria-labelledby={`${uid}-tab-${active.id}`}
        tabIndex={0}
        className="min-h-[18rem] rounded-[12px] p-6 card sm:p-9"
      >
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.12, ease: [0.3, 0, 1, 1] } }}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-h3 text-fg">{active.label}</h3>
              <p className="text-sm text-muted">{active.description}</p>
            </div>
            <ul className="mt-7 flex flex-wrap gap-2">
              {active.skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-[8px] border border-border bg-bg px-4 py-2.5 text-sm font-medium text-fg transition-colors duration-[400ms] ease-power2 hover:border-fg"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
