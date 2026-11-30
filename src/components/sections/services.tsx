import { Reveal } from "@/components/motion/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/portfolio";

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="services"
          index="06"
          eyebrow="What I can do for you"
          title="Value I bring to your team."
          description="Whether you need a front-end specialist, a full-stack generalist or someone who can ship AI features to real users — here's where I make an impact."
        />

        <ul className="grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = s.icon;
            return (
              <Reveal
                as="li"
                key={s.title}
                delay={Math.min(i * 0.04, 0.2)}
                className="group relative border-r border-b border-border p-6 transition-colors duration-[400ms] ease-power2 hover:bg-surface sm:p-8"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-lime transition-transform duration-[600ms] ease-swap group-hover:scale-x-100"
                />
                <div className="flex items-start justify-between">
                  <span className="grid size-11 place-items-center rounded-[8px] bg-surface text-fg transition-colors duration-[400ms] ease-power2 group-hover:bg-bg">
                    <Icon className="size-5" aria-hidden="true" />
                  </span>
                  <span className="text-sm font-medium text-accent tabular-nums">0{i + 1}</span>
                </div>
                <h3 className="mt-8 text-h3 text-fg">{s.title}</h3>
                <p className="mt-3 text-muted">{s.description}</p>
                <ul className="mt-6 flex flex-wrap gap-1.5">
                  {s.tags.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-neutral-fill px-2.5 py-1 text-micro text-neutral-text"
                    >
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
