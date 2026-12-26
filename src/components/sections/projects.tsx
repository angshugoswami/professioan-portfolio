import { LayersScene } from "@/components/scenes/layers-scene";
import { Reveal, Tilt } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { projects, sections } from "@/data/profile";
import { AgentRun } from "./agent-run";

const GATE = "Human approval";

/** Line icons for the control areas. */
const icons: Record<string, string> = {
  Access: "M5 9V6.5a4 4 0 0 1 8 0V9 M4 9h10v7H4z M9 12v1.5",
  Data: "M3.5 4.5c0-1.1 2.5-2 5.5-2s5.5.9 5.5 2-2.5 2-5.5 2-5.5-.9-5.5-2Zm0 0v9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2v-9 M3.5 9c0 1.1 2.5 2 5.5 2s5.5-.9 5.5-2",
  Oversight:
    "M1.5 9S4.5 3.5 9 3.5 16.5 9 16.5 9 13.5 14.5 9 14.5 1.5 9 1.5 9Z M9 11.2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4Z",
  Tenancy: "M2.5 15.5h13 M4 15.5V5l5-2.5 5 2.5v10.5 M7 8h1 M10 8h1 M7 11h1 M10 11h1",
};

function Icon({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Projects() {
  return (
    <section aria-labelledby="projects" className="section">
      <div className="wrap">
        <SectionHeader id="projects" {...sections.projects} />
        {projects.map((project) => (
          <article key={project.name} className="space-y-6">
            <div className="project-stage grid gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-12">
              <div>
                <Reveal variant="flip">
                  <p className="flex flex-wrap items-center gap-2">
                    <span className="chip bg-paper text-muted">Personal project</span>
                    {project.status && (
                      <span className="chip chip-ok is-live">{project.status}</span>
                    )}
                  </p>
                  <h3 className="mt-6">
                    <span className="t-display block">{project.name}</span>
                    <span className="t-h3 mt-2 block text-muted">{project.subtitle}</span>
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label="Stack">
                    {project.stack.map((s) => (
                      <li key={s} className="tag bg-paper">
                        {s}
                      </li>
                    ))}
                  </ul>
                </Reveal>
                <ol className="mt-8 space-y-3">
                  {project.points.map((p, i) => (
                    <Reveal as="li" key={p} index={i + 1} variant="deal">
                      <Tilt max={3} className="card flex gap-4">
                        <span className="cap-num">0{i + 1}</span>
                        <div>
                          {project.pointTitles?.[i] && (
                            <p className="font-semibold">{project.pointTitles[i]}</p>
                          )}
                          <p className="t-small mt-1 text-muted">{p}</p>
                        </div>
                      </Tilt>
                    </Reveal>
                  ))}
                </ol>
                {project.url && (
                  <a href={project.url} className="text-link mt-6 inline-block">
                    View project
                  </a>
                )}
              </div>
              {project.flow && (
                <Reveal index={1} variant="deal" className="self-center">
                  <LayersScene
                    layers={project.flow.steps.map((s) => s.name)}
                    gate={GATE}
                  />
                  <p className="t-small mt-3 text-subtle">
                    Illustration: the layers every agent action passes through.
                  </p>
                </Reveal>
              )}
            </div>

            {project.flow && (
              <Reveal variant="deal" className="card p-5 sm:p-8">
                <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <h4 className="t-h3 font-semibold">{project.flow.title}</h4>
                    <p className="t-small mt-1 text-muted">
                      One write action, from the agent to the tenant&apos;s system.
                    </p>
                  </div>
                  <span className="chip bg-surface text-muted">Illustrative run</span>
                </div>
                <AgentRun steps={project.flow.steps} gate={GATE} />
              </Reveal>
            )}

            {project.controls && (
              <div>
                <h4 className="t-h3 mt-10 mb-4 font-semibold">Controls</h4>
                <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                  {project.controls.map((c, i) => (
                    <Reveal as="li" key={c.name} index={i} variant="deal">
                      <Tilt max={5} className="card h-full">
                        <span className="control-icon">
                          <Icon d={icons[c.name] ?? icons.Access} />
                        </span>
                        <p className="mt-4 font-semibold">{c.name}</p>
                        <ul className="mt-3 space-y-2">
                          {c.items.map((item) => (
                            <li
                              key={item}
                              className="t-small flex items-start gap-2 text-muted"
                            >
                              <svg
                                width="14"
                                height="14"
                                viewBox="0 0 14 14"
                                fill="none"
                                aria-hidden
                                className="mt-0.5 shrink-0 text-ok"
                              >
                                <path
                                  d="M3 7.2 5.8 10 11 4"
                                  stroke="currentColor"
                                  strokeWidth="1.6"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                              {item}
                            </li>
                          ))}
                        </ul>
                      </Tilt>
                    </Reveal>
                  ))}
                </ul>
              </div>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
