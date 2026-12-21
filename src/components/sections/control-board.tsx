import { Reveal } from "@/components/ui/motion";
import type { Project } from "@/data/profile";

/** Architecture view of a project: the path of one action, then the controls around it. */
export function ControlBoard({ project }: { project: Project }) {
  const { flow, controls } = project;
  if (!flow) return null;
  return (
    <Reveal className="board">
      <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{flow.title}</h3>
      <ol
        className="flow"
        style={{ "--steps": flow.steps.length } as React.CSSProperties}
      >
        {flow.steps.map((step, i) => (
          <li key={step.name} style={{ "--step": i } as React.CSSProperties}>
            <h4 className="font-semibold">{step.name}</h4>
            <p className="mt-1 text-[0.95rem] leading-relaxed text-soft">{step.detail}</p>
          </li>
        ))}
      </ol>
      {controls && (
        <dl className="controls">
          {controls.map((control) => (
            <div key={control.name}>
              <dt className="font-semibold">{control.name}</dt>
              {control.items.map((item) => (
                <dd key={item} className="mt-2 text-[0.95rem] text-soft">
                  {item}
                </dd>
              ))}
            </div>
          ))}
        </dl>
      )}
    </Reveal>
  );
}
