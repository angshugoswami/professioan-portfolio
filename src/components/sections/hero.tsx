import { Reveal } from "@/components/motion/reveal";
import { Portrait } from "@/components/sections/portrait";
import { ArrowBadge } from "@/components/ui/arrow-badge";
import { DownloadCvButton } from "@/components/ui/download-cv-button";
import { OpenToWorkBadge } from "@/components/ui/open-to-work-badge";
import { SocialIcon } from "@/components/ui/social-icon";
import { experience, profile } from "@/data/portfolio";
import { buttonVariants } from "@/lib/utils";

export function Hero() {
  const current = experience[0];
  const facts = [
    { label: "Based in", value: `${profile.country} · ${profile.timezone.label}` },
    { label: "Experience", value: "2.5+ years" },
    { label: "Currently", value: `${current.role}, ${current.company}` },
    { label: "Open to", value: "Remote · Hybrid · On-site · Relocation" },
  ];

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative pt-[calc(7rem+env(safe-area-inset-top))] pb-[var(--section-y)] md:pt-40"
    >
      <div className="container-page">
        <div className="grid items-center gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-16 xl:gap-24">
          <div className="flex min-w-0 flex-col items-start">
            <Reveal y={8}>
              <OpenToWorkBadge />
            </Reveal>

            <h1 id="hero-title" className="mt-8 text-fg">
              <span className="block text-display">{profile.name}</span>
              <span className="mt-4 block text-h2 font-medium">
                Full Stack Developer{" "}
                <span className="text-subtle" aria-hidden="true">
                  |
                </span>
                <span className="sr-only">,</span> <span className="mark-lime">Front End Specialist</span>
              </span>
            </h1>

            <Reveal delay={0.08}>
              <p className="mt-6 max-w-xl text-lg text-muted">{profile.valueProposition}</p>
            </Reveal>

            <Reveal delay={0.16} className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <DownloadCvButton size="lg" className="w-full justify-between sm:w-auto" />
              <a
                href="#contact"
                className={buttonVariants({
                  tone: "outline",
                  size: "lg",
                  className: "w-full justify-between sm:w-auto",
                })}
              >
                Contact me
                <ArrowBadge />
              </a>
            </Reveal>

            <Reveal delay={0.24} className="mt-8">
              <ul className="flex gap-2" aria-label="Social links">
                {profile.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="grid size-11 place-items-center rounded-[8px] border border-border text-muted transition-colors duration-[400ms] ease-power2 hover:border-fg hover:text-fg"
                    >
                      <SocialIcon icon={s.icon} className="size-[18px]" />
                      <span className="sr-only">{s.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* Not wrapped in <Reveal>: the portrait is the LCP element and must paint immediately. */}
          <Portrait />
        </div>

        <Reveal delay={0.1} className="mt-20 md:mt-24">
          <dl className="grid grid-cols-2 border-t border-border lg:grid-cols-4">
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={[
                  "border-b border-border py-5 pr-4 lg:border-b-0",
                  i % 2 === 1 ? "pl-4 sm:pl-6" : "",
                  i > 0 ? "lg:border-l lg:pl-6" : "",
                  i % 2 === 1 ? "border-l" : "",
                ].join(" ")}
              >
                <dt className="text-micro text-accent">{f.label}</dt>
                <dd className="mt-1.5 text-sm font-medium text-fg">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
