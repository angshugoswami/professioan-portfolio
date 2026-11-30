"use client";

import { AnimatePresence, m } from "framer-motion";
import { useId, useRef, useState } from "react";

import { SkillIcon } from "@/components/ui/skill-icon";
import { skillGroupIcons } from "@/data/skill-icons";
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
          const GroupIcon = skillGroupIcons[g.id];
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
                "flex min-h-12 shrink-0 items-center justify-between gap-4 rounded-[8px] border py-2 pr-4 pl-2.5 text-left text-sm font-medium transition-colors duration-[400ms] ease-power2",
                selected
                  ? "border-transparent bg-inverse text-on-inverse"
                  : "border-border text-muted hover:border-fg hover:text-fg",
              )}
            >
              <span className="flex items-center gap-3">
                {GroupIcon && (
                  <span
                    aria-hidden="true"
                    className={cn(
                      "grid size-7 place-items-center rounded-[6px] transition-colors duration-[400ms] ease-power2",
                      selected ? "bg-lime text-on-lime" : "bg-surface text-fg",
                    )}
                  >
                    <GroupIcon className="size-4" strokeWidth={1.75} />
                  </span>
                )}
                {g.label}
              </span>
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
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-2 border-b border-border pb-6">
              <div>
                <p className="text-micro text-accent tabular-nums">
                  {String(active.skills.length).padStart(2, "0")} skills
                </p>
                <h3 className="mt-1 text-h1 text-fg">{active.label}</h3>
              </div>
              <p className="text-sm text-muted">{active.description}</p>
            </div>
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
              {active.skills.map((skill, i) => (
                <m.li
                  key={skill}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { delay: Math.min(i * 0.03, 0.24), duration: 0.3, ease: [0.16, 1, 0.3, 1] },
                  }}
                  className="group/skill flex items-center gap-3 rounded-[8px] border border-border bg-bg p-2.5 pr-4 text-sm font-medium text-fg transition-colors duration-[400ms] ease-power2 hover:border-fg"
                >
                  <SkillIcon skill={skill} className="group-hover/skill:-translate-y-0.5" />
                  {skill}
                </m.li>
              ))}
            </ul>
          </m.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
