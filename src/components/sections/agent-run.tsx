"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/profile";
import { useReducedMotion } from "@/lib/hooks";

type Steps = NonNullable<Project["flow"]>["steps"];

/** The run, as [stage, waiting] pairs, and how long each lasts in ms. */
function phases(steps: Steps) {
  const list: { stage: number; waiting: boolean; ms: number }[] = [];
  steps.forEach((s, i) => {
    if (s.waiting) list.push({ stage: i, waiting: true, ms: 1800 });
    list.push({ stage: i, waiting: false, ms: 1100 });
  });
  list.push({ stage: steps.length, waiting: false, ms: 2600 });
  return list;
}

/**
 * One agent action moving through the platform, stage by stage, pausing
 * until a person approves it. With reduced motion every stage shows as done.
 */
export function AgentRun({ steps, gate }: { steps: Steps; gate: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { amount: 0.35 });
  const reduced = useReducedMotion();
  const [at, setAt] = useState(-1);
  const run = phases(steps);
  const live = seen && !reduced;

  useEffect(() => {
    if (!live) return;
    let i = at;
    let timer = 0;
    const next = () => {
      i = (i + 1) % run.length;
      setAt(i);
      timer = window.setTimeout(next, run[i].ms);
    };
    timer = window.setTimeout(next, at < 0 ? 400 : run[at].ms);
    return () => window.clearTimeout(timer);
    // `at` is read once, to resume where the run stopped.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live]);

  const phase =
    !live || at < 0 ? { stage: reduced ? steps.length : -1, waiting: false } : run[at];
  const last = steps.length - 1;
  const reach = Math.min(Math.max(phase.stage, 0), last);

  return (
    <div ref={ref} className="agent-run relative">
      {/* The track joining the stages, with the request travelling along it */}
      <div aria-hidden className="run-track hidden lg:block">
        <span
          className="run-fill"
          style={{ transform: `scaleX(${phase.stage < 0 ? 0 : reach / last})` }}
        />
        <span
          className={`run-packet ${phase.stage < 0 || phase.stage > last ? "opacity-0" : ""} ${phase.waiting ? "is-waiting" : ""}`}
          style={{ left: `${(reach / last) * 100}%` }}
        />
      </div>

      <ol className="grid gap-3 lg:grid-cols-5">
        {steps.map((step, i) => {
          const active = phase.stage === i;
          const state =
            phase.stage > i
              ? "done"
              : active
                ? phase.waiting
                  ? "waiting"
                  : "active"
                : "queued";
          return (
            <li
              key={step.name}
              className={`run-stage is-${state} ${step.name === gate ? "is-gate" : ""}`}
            >
              <span aria-hidden className="run-node" />
              <div className="run-card card">
                <p className="t-micro flex items-center justify-between text-muted">
                  <span className="tabular-nums">0{i + 1}</span>
                  {step.name === gate && <span className="text-olive">Gate</span>}
                </p>
                <p className="mt-3 font-semibold">{step.name}</p>
                <p className="t-small mt-1.5 text-muted">{step.detail}</p>
                <p className="mt-4 min-h-6">
                  {state === "waiting" ? (
                    <span className="chip bg-warn-bg text-warn">{step.waiting}</span>
                  ) : state === "queued" ? (
                    <span className="chip bg-surface text-subtle">Queued</span>
                  ) : (
                    <span
                      className={`chip chip-ok ${state === "active" ? "is-live" : ""}`}
                    >
                      {step.status}
                    </span>
                  )}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
