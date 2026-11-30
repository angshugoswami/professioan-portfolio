import { ProjectGallery } from "@/components/sections/project-gallery";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/portfolio";

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="projects"
          index="04"
          eyebrow="Projects"
          title="Selected work across product domains."
          description="The product domains I build for at TGB INFOTECH. Open any card for the full case study."
        />
        <ProjectGallery projects={projects} />
      </div>
    </section>
  );
}
