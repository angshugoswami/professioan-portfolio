import { LayersScene } from "@/components/scenes/layers-scene";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { projects, sections } from "@/data/profile";

const GATE = "Human approval";

export function Projects() {
  return (
    <section aria-labelledby="projects" className="section">
      <div className="wrap">
        <SectionHeader id="projects" {...sections.projects} />
        {projects.map((project) => (
          <article key={project.name} className="space-y-10">
            <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
              <Reveal>
                <p className="t-micro text-muted">Personal project</p>
                <h3 className="t-h2 mt-3">
                  {project.name}
                  <span className="text-muted">, {project.subtitle}</span>
                </h3>
                <ul className="mt-4 flex flex-wrap gap-2" aria-label="Stack">
                  {project.stack.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
                <ul className="ticks mt-6 space-y-3 text-muted">
                  {project.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                {project.url && (
                  <a href={project.url} className="text-link mt-6 inline-block">
                    View project
                  </a>
                )}
              </Reveal>
              {project.flow && (
                <Reveal index={1}>
                  <LayersScene
                    layers={project.flow.steps.map((s) => s.name)}
                    gate={GATE}
                  />
                </Reveal>
              )}
            </div>

            {project.flow && (
              <Reveal variant="deal">
                <div className="panel overflow-hidden">
                  <h4 className="t-h3 border-b border-rule px-6 py-4">
                    {project.flow.title}
                  </h4>
                  <ol className="grid md:grid-cols-5">
                    {project.flow.steps.map((step, i) => (
                      <li
                        key={step.name}
                        className={`p-6 ${i ? "border-t border-rule md:border-t-0 md:border-l" : ""} ${
                          step.name === GATE ? "bg-surface" : ""
                        }`}
                      >
                        <p className="t-micro flex items-center gap-2 text-muted">
                          <span className="tabular-nums">0{i + 1}</span>
                          {step.name === GATE && (
                            <span className="chip chip-ok">Gate</span>
                          )}
                        </p>
                        <p className="mt-3 font-semibold">{step.name}</p>
                        <p className="t-small mt-1.5 text-muted">{step.detail}</p>
                      </li>
                    ))}
                  </ol>
                </div>
              </Reveal>
            )}

            {project.controls && (
              <Reveal>
                <table className="w-full border-collapse text-left">
                  <caption className="t-h3 mb-4 text-left">Controls</caption>
                  <thead className="sr-only">
                    <tr>
                      <th scope="col">Area</th>
                      <th scope="col">Controls</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.controls.map((c) => (
                      <tr key={c.name} className="border-t border-rule last:border-b">
                        <th scope="row" className="w-40 py-4 pr-6 align-top font-medium">
                          {c.name}
                        </th>
                        <td className="py-4 text-muted">{c.items.join(" · ")}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </Reveal>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
