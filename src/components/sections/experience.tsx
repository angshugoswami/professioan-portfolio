import type { ReactNode } from "react";
import { OnboardingScene } from "@/components/scenes/onboarding-scene";
import { ProductsScene } from "@/components/scenes/products-scene";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { experience, sections } from "@/data/profile";

/** One presentation scene per role, in the same order as the roles. */
const scenes: ReactNode[] = [<OnboardingScene key="a" />, <ProductsScene key="b" />];

export function Experience() {
  return (
    <section aria-labelledby="experience" className="section">
      <div className="wrap">
        <SectionHeader id="experience" {...sections.experience} />
        <ol className="space-y-16 md:space-y-24">
          {experience.map((role, i) => (
            <li key={role.company} className="grid gap-8 lg:grid-cols-2 lg:gap-14">
              <Reveal className={i % 2 ? "lg:order-2" : ""}>
                <p className="t-micro text-muted">
                  {role.label} · {role.start} to {role.end}
                </p>
                <h3 className="t-h2 mt-3">{role.title}</h3>
                <p className="mt-1.5">
                  {role.url ? (
                    <a
                      href={role.url}
                      className="text-link font-medium"
                      target="_blank"
                      rel="noopener"
                    >
                      {role.company}
                    </a>
                  ) : (
                    <span className="font-medium">{role.company}</span>
                  )}
                  {role.note && <span className="text-muted">, {role.note}</span>}
                </p>
                <ul className="ticks mt-6 space-y-3 text-muted">
                  {role.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </Reveal>
              <Reveal index={1} className="self-start lg:sticky lg:top-28">
                {scenes[i]}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
