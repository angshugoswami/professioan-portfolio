"use client";

import { useInView } from "framer-motion";
import { useRef } from "react";
import { Reveal, Tilt } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { education, experience, sections } from "@/data/profile";

/** A ring that fills to `percent` when the section is first seen. */
function Ring({
  percent,
  size,
  stroke,
  delay,
  children,
}: {
  percent: number;
  size: number;
  stroke: number;
  delay: number;
  children: React.ReactNode;
}) {
  const r = (size - stroke) / 2;
  return (
    <div
      className="relative grid shrink-0 place-items-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} className="absolute inset-0 -rotate-90" aria-hidden>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--color-surface)"
          strokeWidth={stroke}
        />
        <circle
          className="ring-fill"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="var(--color-olive)"
          strokeWidth={stroke}
          strokeLinecap="round"
          pathLength={100}
          style={
            {
              "--to": 100 - percent,
              transitionDelay: `${delay}ms`,
            } as React.CSSProperties
          }
        />
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  );
}

/* Oldest first, so the line runs from school to the degree and on to work. */
const steps = [...education].reverse();
const firstRole = experience[experience.length - 1];

export function Education() {
  const ref = useRef<HTMLOListElement>(null);
  const drawn = useInView(ref, { once: true, amount: 0.25 });

  return (
    <section aria-labelledby="education" className="section">
      <div className="wrap">
        <SectionHeader id="education" {...sections.education} />
        <ol
          ref={ref}
          className={`edu relative grid gap-10 lg:grid-cols-[1fr_1fr_1.7fr] lg:gap-5 ${drawn ? "is-drawn" : ""}`}
        >
          {/* The line joining the years: down on phones, across on wide screens */}
          <span aria-hidden className="edu-line edu-line-y lg:hidden" />
          <span aria-hidden className="edu-line edu-line-x hidden lg:block">
            <span className="edu-packet" />
          </span>

          {steps.map((e, i) => {
            const percent = e.score !== undefined ? e.score * 10 : parseFloat(e.result);
            const delay = 400 + i * 450;
            const marker = (
              <div className="relative flex h-3.5 items-center gap-1">
                <span className="edu-node" style={{ transitionDelay: `${delay}ms` }} />
                <span className="t-micro relative bg-paper px-2 font-semibold tabular-nums">
                  {e.year}
                </span>
              </div>
            );

            if (e.score === undefined)
              return (
                <li key={e.title} className="flex flex-col">
                  {marker}
                  <Reveal variant="deal" index={i} className="mt-5 flex-1">
                    <Tilt max={5} className="card flex h-full flex-col">
                      <p className="t-micro text-muted">School · {e.year}</p>
                      <h3 className="t-h3 mt-2 font-semibold">{e.title}</h3>
                      <p className="t-small mt-1 text-muted">{e.place}</p>
                      <div className="mt-auto flex items-center gap-4 border-t border-rule pt-5 [transform-style:preserve-3d] max-lg:mt-6">
                        <div className="edu-pop edu-pop-sm">
                          <Ring percent={percent} size={84} stroke={6} delay={delay}>
                            <span className="text-[0.95rem] font-semibold tabular-nums">
                              {e.result}
                            </span>
                          </Ring>
                        </div>
                        <p className="t-small text-muted">Overall result</p>
                      </div>
                    </Tilt>
                  </Reveal>
                </li>
              );

            const [degree, discipline] = e.title.split(/, (.+)/);
            return (
              <li key={e.title} className="flex flex-col">
                <div className="flex h-3.5 items-center justify-between gap-4">
                  {marker}
                  <a
                    href="#experience"
                    className="edu-next t-micro hidden items-center gap-2 lg:inline-flex"
                  >
                    Then: {firstRole.title}, {firstRole.company}
                    <span aria-hidden>→</span>
                  </a>
                </div>
                <Reveal variant="deal" index={i} className="mt-5 flex-1">
                  <Tilt
                    max={4}
                    className="card edu-degree relative h-full overflow-visible"
                  >
                    <div className="flex flex-col gap-8 [transform-style:preserve-3d] sm:flex-row sm:items-center sm:justify-between">
                      <div className="max-w-sm">
                        <p className="t-micro text-olive">Degree · {e.year}</p>
                        <h3 className="t-h2 mt-3">{degree}</h3>
                        <p className="mt-2 font-medium">{discipline}</p>
                        <p className="t-small mt-4 flex items-center gap-2 text-muted">
                          <svg
                            width="14"
                            height="14"
                            viewBox="0 0 14 14"
                            fill="none"
                            aria-hidden
                          >
                            <path
                              d="M1 5 7 2l6 3-6 3-6-3Z M3.5 6.3v3c1 .9 2.2 1.3 3.5 1.3s2.5-.4 3.5-1.3v-3"
                              stroke="currentColor"
                              strokeWidth="1.2"
                              strokeLinejoin="round"
                            />
                          </svg>
                          {e.place}
                        </p>
                      </div>
                      <div className="edu-pop self-center">
                        <Ring percent={percent} size={168} stroke={10} delay={delay}>
                          <span className="block text-[2.6rem] leading-none font-semibold tracking-tight tabular-nums">
                            {e.score.toFixed(2)}
                          </span>
                          <span className="t-micro mt-1.5 block text-muted">
                            / 10 CGPA
                          </span>
                        </Ring>
                      </div>
                    </div>
                  </Tilt>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
