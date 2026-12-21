import { Experience, Projects, Summary } from "@/components/sections/chapters";
import { Contact } from "@/components/sections/contact";
import { EducationChapter } from "@/components/sections/education";
import { Hero } from "@/components/sections/hero";
import { Skills } from "@/components/sections/skills";
import { Backdrop } from "@/components/story/backdrop";
import { StoryThread } from "@/components/story/story-thread";
import { StillSea } from "@/components/story/still-sea";

/**
 * The order here is the order of the 3D shapes in src/lib/formations.ts.
 * If you add or remove a chapter, add or remove its shape too.
 */
export default function Home() {
  return (
    <>
      <Backdrop>
        <StillSea />
      </Backdrop>
      <main id="main">
        <Hero />
        <Summary />
        <Experience />
        <Projects />
        <Skills />
        <EducationChapter />
        <Contact />
      </main>
      <StoryThread />
    </>
  );
}
