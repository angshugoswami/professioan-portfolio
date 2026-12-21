import { Chapter } from "@/components/story/chapter";
import { Reveal } from "@/components/ui/motion";
import { chapters, education } from "@/data/profile";

/** A score out of ten as a row of beads, the last one filled part of the way. */
function BeadScore({ score }: { score: number }) {
  return (
    <div aria-hidden className="score">
      {Array.from({ length: 10 }, (_, i) => {
        const fill = `${Math.min(Math.max(score - i, 0), 1) * 100}%`;
        return (
          <span key={i} style={{ "--fill": fill, "--k": i } as React.CSSProperties} />
        );
      })}
    </div>
  );
}

export function EducationChapter() {
  return (
    <Chapter id="education" side="left" label={chapters.education} title="Education">
      <ol className="years">
        {education.map((item) => (
          <li key={item.title} data-lead={item.score ? "" : undefined}>
            <Reveal>
              <p className="years-date">{item.year}</p>
              <h3 className="years-title">{item.title}</h3>
              <p className="mt-1 text-soft">{item.place}</p>
              {item.score ? (
                <>
                  <p className="mt-6 text-5xl font-semibold tracking-tight">
                    {item.score}
                    <span className="ml-3 text-lg font-medium tracking-normal text-soft">
                      CGPA out of 10
                    </span>
                  </p>
                  <BeadScore score={item.score} />
                </>
              ) : (
                <p className="mt-1 font-medium">{item.result}</p>
              )}
            </Reveal>
          </li>
        ))}
      </ol>
    </Chapter>
  );
}
