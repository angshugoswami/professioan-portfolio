import { Reveal } from "@/components/motion/reveal";
import { SkillsExplorer } from "@/components/sections/skills-explorer";
import { SectionHeading } from "@/components/ui/section-heading";
import { SkillIcon } from "@/components/ui/skill-icon";
import { skillGroups } from "@/data/portfolio";

const marqueeSkills = skillGroups.flatMap((g) => g.skills.slice(0, 6));

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="skills"
          index="02"
          eyebrow="Skills"
          title="A toolkit built for production."
          description="From React.js and Next.js interfaces to Node.js integration, REST APIs and MongoDB — everything here is something I use at work."
        />
      </div>

      {/* Decorative marquee — the accessible list lives in the tabs below. */}
      <div
        aria-hidden="true"
        className="group mb-12 overflow-hidden border-y border-border bg-surface mask-fade-x py-4"
      >
        <div className="flex w-max animate-marquee items-center gap-8 group-hover:[animation-play-state:paused]">
          {[...marqueeSkills, ...marqueeSkills].map((s, i) => (
            <span
              key={`${s}-${i}`}
              className="flex items-center gap-3 text-lg font-medium whitespace-nowrap text-fg [&>span:last-child]:ml-5"
            >
              <SkillIcon skill={s} className="size-8" />
              {s}
              <span className="size-1.5 rounded-full bg-lime" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-page">
        <Reveal>
          <SkillsExplorer groups={skillGroups} />
        </Reveal>
      </div>
    </section>
  );
}
