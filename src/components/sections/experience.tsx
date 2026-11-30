import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { Tag } from "@/components/ui/tag";
import { experience } from "@/data/portfolio";

/** Wraps any `emphasis` phrases in <strong> without dangerouslySetInnerHTML. */
function Emphasised({ text, emphasis = [] }: { text: string; emphasis?: string[] }) {
  if (!emphasis.length) return <>{text}</>;
  const escaped = emphasis.map((e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const parts = text.split(new RegExp(`(${escaped.join("|")})`, "g"));
  return (
    <>
      {parts.map((part, i) =>
        emphasis.includes(part) ? (
          <strong key={i} className="font-medium text-fg">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="experience"
          index="03"
          eyebrow="Experience"
          title="Shipping enterprise products, end to end."
        />

        <ol>
          {experience.map((job) => (
            <li key={job.company + job.start} className="grid gap-8 lg:grid-cols-[1fr_1.4fr] lg:gap-12">
              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <div className="rounded-[12px] p-6 card sm:p-8">
                  <p className="flex items-center gap-2 text-micro text-healthy">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
                    Current role · {job.duration}
                  </p>
                  <h3 className="mt-4 text-h1 text-fg">{job.company}</h3>
                  <p className="mt-1 text-muted">{job.role}</p>
                  <p className="mt-6 border-t border-border pt-4 text-sm text-muted tabular-nums">
                    <time dateTime={job.startISO}>{job.start}</time> – {job.end}
                  </p>
                  <p className="mt-4 text-sm text-muted">{job.summary}</p>
                  <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Core stack">
                    {job.stack.map((s) => (
                      <li key={s}>
                        <Tag>{s}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              <ol className="border-t border-border">
                {job.highlights.map((h, i) => (
                  <Reveal
                    as="li"
                    key={h.text.slice(0, 32)}
                    delay={Math.min(i * 0.03, 0.15)}
                    className="group grid grid-cols-[2.5rem_1fr] gap-2 border-b border-border py-5"
                  >
                    <span className="pt-0.5 text-sm font-medium text-accent tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="text-muted">
                      <Emphasised text={h.text} emphasis={h.emphasis} />
                    </p>
                  </Reveal>
                ))}
              </ol>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
