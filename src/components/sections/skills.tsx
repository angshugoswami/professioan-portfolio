"use client";

import { useScroll } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { chapters, skillGroups } from "@/data/profile";

/**
 * A pinned chapter. Scrolling steps through the skill groups while the 3D beads
 * rebuild themselves into an object for each one.
 */
export function Skills() {
  const section = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);
  const { scrollY } = useScroll();

  useEffect(() => {
    const update = () => {
      const steps = section.current?.querySelectorAll("[data-chapter]") ?? [];
      let current = 0;
      steps.forEach((step, i) => {
        if (step.getBoundingClientRect().top < window.innerHeight * 0.47) current = i;
      });
      setActive(current);
    };
    // Also once after mount, because the page can open partway down.
    const frame = requestAnimationFrame(update);
    const stop = scrollY.on("change", update);
    return () => {
      cancelAnimationFrame(frame);
      stop();
    };
  }, [scrollY]);

  return (
    <section
      ref={section}
      id="skills"
      aria-labelledby="skills-title"
      className="skills"
      style={{ "--groups": skillGroups.length } as React.CSSProperties}
    >
      {skillGroups.map((group, i) => (
        <div
          key={group.name}
          id={`skills-${i + 1}`}
          data-chapter={i ? "step" : ""}
          className="skills-step"
          style={{ "--i": i } as React.CSSProperties}
        />
      ))}
      <div className="skills-stage">
        <div className="shell">
          <div className="skills-text">
            <h2 id="skills-title" className="text-lg font-medium text-blue">
              {chapters.skills}
            </h2>
            <div className="skills-panels">
              {skillGroups.map((group, i) => (
                <div
                  key={group.name}
                  className="skills-panel"
                  data-state={i === active ? "on" : i < active ? "past" : "next"}
                >
                  <h3 className="skills-name">{group.name}</h3>
                  <ul className="skills-list">
                    {group.skills.map((skill, k) => (
                      <li key={skill} style={{ "--k": k } as React.CSSProperties}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 max-w-md text-soft">{group.usedIn}</p>
                </div>
              ))}
            </div>
            <nav aria-label="Skill groups" className="skills-nav">
              {skillGroups.map((group, i) => (
                <a
                  key={group.name}
                  href={`#skills-${i + 1}`}
                  aria-label={group.name}
                  aria-current={i === active ? "step" : undefined}
                />
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
