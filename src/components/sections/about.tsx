import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { domains, profile, stats } from "@/data/portfolio";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="about"
          index="01"
          eyebrow="About"
          title={
            <>
              Front-end craft with a <span className="mark-lime">passion for UI/UX</span>.
            </>
          }
        />

        <div className="grid gap-4 lg:grid-cols-12">
          <Reveal className="rounded-[12px] p-6 card sm:p-10 lg:col-span-7">
            <div className="space-y-5 text-lg text-muted">
              {profile.summary.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.06} className="rounded-[12px] bg-band p-6 text-band-fg sm:p-10 lg:col-span-5">
            <h3 className="text-sm font-medium text-band-muted">How I work</h3>
            <p className="mt-5 text-lg leading-relaxed">{profile.workStyle}</p>
          </Reveal>

          <ul className="grid grid-cols-1 border-t border-l border-border sm:grid-cols-3 lg:col-span-12">
            {stats.map((s, i) => (
              <Reveal
                as="li"
                key={s.label}
                delay={0.04 * i}
                className="border-r border-b border-border p-5 transition-colors duration-[400ms] ease-power2 hover:bg-surface sm:p-7"
              >
                <p className="text-display text-accent tabular-nums">{s.value}</p>
                <p className="mt-3 text-sm font-medium text-fg">{s.label}</p>
                <p className="mt-1 text-micro font-normal text-muted">{s.detail}</p>
              </Reveal>
            ))}
          </ul>

          <Reveal className="flex flex-col gap-4 py-2 lg:col-span-12 lg:flex-row lg:items-center lg:gap-8">
            <h3 className="shrink-0 text-sm font-medium text-accent">Domain experience</h3>
            <ul className="flex flex-wrap gap-2">
              {domains.map((d) => (
                <li key={d} className="rounded-full bg-neutral-fill px-3 py-1.5 text-sm text-neutral-text">
                  {d}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
