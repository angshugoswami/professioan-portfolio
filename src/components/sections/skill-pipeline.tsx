"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/ui/motion";
import { destinations, skillGroups } from "@/data/profile";
import { useReducedMotion } from "@/lib/hooks";

type Pipe = { d: string; group: number; dest: number };
type Focus = { group?: number; dest?: number } | null;

/** Where a group's pipes go, as indexes into `destinations`. */
const targets = skillGroups.map((g) =>
  g.usedAt.map((name) => destinations.findIndex((d) => d.name === name)),
);
const inbound = destinations.map((_, di) => targets.filter((t) => t.includes(di)).length);

/**
 * Skill groups on the left, the roles and project they were used in on the
 * right, joined by pipes with data flowing along them. Pointing at either end
 * lights up its pipes. On narrow screens each card names its destinations.
 */
export function SkillPipeline() {
  const box = useRef<HTMLDivElement>(null);
  const from = useRef<(HTMLLIElement | null)[]>([]);
  const to = useRef<(HTMLLIElement | null)[]>([]);
  const [pipes, setPipes] = useState<Pipe[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [hover, setFocus] = useState<Focus>(null);
  const [tour, setTour] = useState<number | null>(null);
  const drawn = useInView(box, { once: true, amount: 0.2 });
  const seen = useInView(box, { amount: 0.3 });
  const reduced = useReducedMotion();
  const focus: Focus = hover ?? (tour === null ? null : { group: tour });

  // While no one is pointing at it, the diagram walks through each group in turn.
  useEffect(() => {
    if (!seen || reduced || hover || pipes.length === 0) return;
    let step = -1;
    const id = window.setInterval(() => {
      step = (step + 1) % (skillGroups.length + 1);
      setTour(step === skillGroups.length ? null : step);
    }, 2400);
    return () => {
      window.clearInterval(id);
      setTour(null);
    };
  }, [seen, reduced, hover, pipes.length]);

  // Draws the pipes between the cards wherever the layout puts them.
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const measure = () => {
      if (!window.matchMedia("(min-width: 1024px)").matches) return setPipes([]);
      const b = el.getBoundingClientRect();
      const used = destinations.map(() => 0);
      const list: Pipe[] = [];
      targets.forEach((dests, gi) => {
        const a = from.current[gi]?.getBoundingClientRect();
        if (!a) return;
        dests.forEach((di, k) => {
          const t = to.current[di]?.getBoundingClientRect();
          if (!t) return;
          const x1 = a.right - b.left;
          const y1 = a.top + a.height / 2 - b.top + (k - (dests.length - 1) / 2) * 14;
          const x2 = t.left - b.left;
          const y2 =
            t.top + t.height / 2 - b.top + (used[di]++ - (inbound[di] - 1) / 2) * 14;
          const mx = (x1 + x2) / 2;
          list.push({
            d: `M${x1} ${y1}C${mx} ${y1} ${mx} ${y2} ${x2} ${y2}`,
            group: gi,
            dest: di,
          });
        });
      });
      setSize({ w: b.width, h: b.height });
      setPipes(list);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const lit = (p: Pipe) => !focus || focus.group === p.group || focus.dest === p.dest;
  const groupLit = (gi: number) =>
    focus?.group === gi ||
    (focus?.dest !== undefined && targets[gi].includes(focus.dest));
  const destLit = (di: number) =>
    focus?.dest === di ||
    (focus?.group !== undefined && targets[focus.group].includes(di));

  return (
    <div
      ref={box}
      className={`pipeline relative ${drawn ? "is-drawn" : ""} ${focus ? "has-focus" : ""}`}
    >
      <div className="mb-4 hidden grid-cols-[minmax(0,1.2fr)_minmax(8rem,0.55fr)_minmax(0,0.7fr)] lg:grid">
        <p className="t-micro text-muted">Skill groups</p>
        <p className="t-micro text-center text-muted">Pipeline</p>
        <p className="t-micro text-muted">Used at</p>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1.2fr)_minmax(8rem,0.55fr)_minmax(0,0.7fr)] lg:gap-0">
        <ol className="space-y-4">
          {skillGroups.map((group, gi) => (
            <li
              key={group.name}
              ref={(el) => {
                from.current[gi] = el;
              }}
              onPointerEnter={() => setFocus({ group: gi })}
              onPointerLeave={() => setFocus(null)}
            >
              <Reveal variant="deal" index={gi}>
                <article
                  className={`card pipe-card relative ${groupLit(gi) ? "is-lit" : ""}`}
                >
                  <span className="port -right-[5px] hidden lg:block" />
                  <header className="flex items-baseline justify-between gap-4">
                    <h3 className="t-h3 font-semibold">
                      <span className="mr-3 text-subtle tabular-nums">0{gi + 1}</span>
                      {group.name}
                    </h3>
                    <span className="t-micro shrink-0 text-muted">
                      {group.skills.length} skills
                    </span>
                  </header>
                  <p className="t-small mt-1.5 text-muted">{group.usedIn}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.skills.map((s) => (
                      <li key={s} className="tag">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 flex items-center gap-3 border-t border-rule pt-4 lg:hidden">
                    <span className="t-micro text-muted">Flows into</span>
                    <span className="mini-pipe" aria-hidden />
                    <span className="flex flex-wrap gap-2">
                      {group.usedAt.map((d) => (
                        <span key={d} className="chip chip-ok">
                          {d}
                        </span>
                      ))}
                    </span>
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>

        <div aria-hidden className="hidden lg:block" />

        <ol className="hidden flex-col justify-around lg:flex">
          {destinations.map((d, di) => (
            <li
              key={d.name}
              ref={(el) => {
                to.current[di] = el;
              }}
              onPointerEnter={() => setFocus({ dest: di })}
              onPointerLeave={() => setFocus(null)}
            >
              <Reveal variant="deal" index={di + 2}>
                <article
                  className={`card pipe-card relative ${destLit(di) ? "is-lit" : ""}`}
                >
                  <span className="port -left-[5px]">
                    <span className="port-pulse" />
                  </span>
                  <p className="t-micro text-muted">{d.kind}</p>
                  <h3 className="t-h3 mt-2 font-semibold">{d.name}</h3>
                  <p className="t-small mt-1 text-muted">{d.detail}</p>
                  <p className="t-micro mt-4 flex items-center gap-2 border-t border-rule pt-3 text-ok">
                    <span className="size-1.5 rounded-full bg-ok" />
                    {inbound[di]} skill groups
                  </p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>

      {pipes.length > 0 && (
        <svg
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 hidden overflow-visible lg:block"
          width={size.w}
          height={size.h}
        >
          {pipes.map((p, i) => (
            <g key={i} className={`pipe ${lit(p) ? "is-lit" : ""}`}>
              <path
                d={p.d}
                pathLength={1}
                className="pipe-base"
                style={{ transitionDelay: `${300 + i * 90}ms` }}
              />
              <path d={p.d} className="pipe-flow" />
              {drawn &&
                !reduced &&
                [0, 1].map((k) => (
                  <circle key={k} r="4" className="pipe-packet">
                    <animateMotion
                      dur={`${2.8 + (i % 3) * 0.35}s`}
                      begin={`-${k * 1.5 + i * 0.37}s`}
                      repeatCount="indefinite"
                      path={p.d}
                      calcMode="spline"
                      keyTimes="0;1"
                      keySplines="0.4 0 0.2 1"
                    />
                  </circle>
                ))}
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
