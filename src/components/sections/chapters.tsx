import { Chapter } from "@/components/story/chapter";
import { Reveal } from "@/components/ui/motion";
import { ControlBoard } from "./control-board";
import { chapters, experience, profile, projects } from "@/data/profile";

function Points({ items }: { items: string[] }) {
  return (
    <ul className="beads mt-8 space-y-5">
      {items.map((item) => (
        <li key={item}>
          <Reveal>{item}</Reveal>
        </li>
      ))}
    </ul>
  );
}

export function Summary() {
  const [lead, ...rest] = profile.summary;
  return (
    <section id="about" data-chapter aria-labelledby="about-title" className="chapter">
      <div className="shell">
        <div className="chapter-text">
          <h2 id="about-title" className="sr-only">
            Summary
          </h2>
          <Reveal>
            <p className="text-2xl leading-snug font-medium text-pretty lg:text-[1.75rem]">
              {lead}
            </p>
          </Reveal>
          {rest.map((p) => (
            <Reveal key={p} className="mt-6 text-soft">
              <p>{p}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <div id="experience">
      {experience.map((role, i) => (
        <Chapter
          key={role.company}
          id={`experience-${i + 1}`}
          side={i % 2 ? "right" : "left"}
          label={role.chapter}
          title={
            role.url ? (
              <a
                href={role.url}
                target="_blank"
                rel="noopener noreferrer"
                className="site-link"
              >
                {role.company}
                <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    d="M6 18 18 6M8 6h10v10"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </a>
            ) : (
              role.company
            )
          }
        >
          <Reveal>
            <p className="mt-5 text-xl font-semibold">{role.title}</p>
            <p className="mt-1 text-soft">
              {role.start} to {role.end}
            </p>
            {role.note && <p className="text-soft">{role.note}</p>}
          </Reveal>
          <Points items={role.points} />
        </Chapter>
      ))}
    </div>
  );
}

export function Projects() {
  return (
    <div id="projects">
      {projects.map((project, i) => (
        <Chapter
          key={project.name}
          id={`project-${i + 1}`}
          side="left"
          label={chapters.projects}
          title={project.name}
          wide={<ControlBoard project={project} />}
        >
          <Reveal>
            <p className="mt-5 text-xl font-semibold">{project.subtitle}</p>
            <p className="mt-1 text-soft">{project.stack.join(", ")}</p>
          </Reveal>
          <Points items={project.points} />
          {project.url && (
            <Reveal className="mt-8">
              <a href={project.url} className="btn btn-quiet">
                Visit {project.name}
              </a>
            </Reveal>
          )}
        </Chapter>
      ))}
    </div>
  );
}
