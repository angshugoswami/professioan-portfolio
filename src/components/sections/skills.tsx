import { SectionHeader } from "@/components/ui/section-header";
import { sections } from "@/data/profile";
import { SkillPipeline } from "./skill-pipeline";

export function Skills() {
  return (
    <section aria-labelledby="skills" className="section">
      <div className="wrap">
        <SectionHeader id="skills" {...sections.skills} />
        <div className="pipeline-stage">
          <SkillPipeline />
        </div>
      </div>
    </section>
  );
}
