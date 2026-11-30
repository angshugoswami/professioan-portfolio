import { Award } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { certifications, education } from "@/data/portfolio";

export function Education() {
  const [degree, ...school] = education;

  return (
    <section id="education" aria-labelledby="education-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="education"
          index="05"
          eyebrow={certifications.length ? "Education and certifications" : "Education"}
          title="Engineering foundations."
        />

        <div className="grid gap-4 lg:grid-cols-5">
          <Reveal className="flex flex-col rounded-[12px] p-6 card sm:p-10 lg:col-span-3">
            <p className="text-sm text-muted tabular-nums">{degree.period}</p>
            <h3 className="mt-2 text-h1 text-fg">{degree.title}</h3>
            <p className="mt-2 text-muted">{degree.institution}</p>
            <p className="mt-auto flex items-baseline gap-2 pt-10">
              <span className="text-display text-accent tabular-nums">8.77</span>
              <span className="text-sm text-muted">/ 10 CGPA</span>
            </p>
          </Reveal>

          <ul className="grid gap-4 lg:col-span-2">
            {school.map((e, i) => (
              <Reveal
                as="li"
                key={e.title}
                delay={0.06 * (i + 1)}
                className="flex items-start justify-between gap-4 rounded-[12px] border border-border p-6 sm:p-8"
              >
                <div>
                  <p className="text-sm text-muted tabular-nums">{e.period}</p>
                  <h3 className="mt-2 text-h3 text-fg">{e.title}</h3>
                  <p className="mt-1 text-sm text-muted">{e.institution}</p>
                </div>
                <p className="shrink-0 text-h2 font-semibold text-accent tabular-nums">{e.detail}</p>
              </Reveal>
            ))}
          </ul>

          {certifications.length > 0 && (
            <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-3">
              {certifications.map((c) => (
                <Reveal as="li" key={c.title} className="rounded-[8px] p-6 card">
                  <Award className="size-5 text-accent" aria-hidden="true" />
                  <p className="mt-4 font-medium text-fg">
                    {c.url ? (
                      <a href={c.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                        {c.title}
                      </a>
                    ) : (
                      c.title
                    )}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {c.issuer} · {c.year}
                  </p>
                </Reveal>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
}
