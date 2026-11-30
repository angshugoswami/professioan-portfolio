import { ArrowUpRight, Clock, MapPin } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { DownloadCvButton } from "@/components/ui/download-cv-button";
import { SectionHeading } from "@/components/ui/section-heading";
import { SocialIcon } from "@/components/ui/social-icon";
import { profile } from "@/data/portfolio";

export function Contact() {
  const channels = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: "mail" as const },
    { label: "Phone", value: profile.phone, href: profile.phoneHref, icon: "phone" as const },
    ...profile.socials
      .filter((s) => s.icon === "linkedin" || s.icon === "github")
      .map((s) => ({
        label: s.label,
        value: s.href.replace(/^https?:\/\/(www\.)?/, ""),
        href: s.href,
        icon: s.icon,
      })),
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-y">
      <div className="container-page">
        <SectionHeading
          id="contact"
          index="08"
          eyebrow="Contact"
          title="Let's build something great together."
          description="Hiring for a front-end or full-stack role? Reach out by email, phone or LinkedIn — or grab my CV and we can talk details."
        />

        <Reveal>
          <ul className="grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
            {channels.map((c) => {
              const external = c.href.startsWith("http");
              return (
                <li key={c.label} className="border-r border-b border-border">
                  <a
                    href={c.href}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                    className="group flex h-full min-h-28 flex-col justify-between gap-6 p-6 transition-colors duration-[400ms] ease-power2 hover:bg-surface sm:p-8"
                  >
                    <span className="flex items-center justify-between">
                      <span className="grid size-11 place-items-center rounded-[8px] bg-surface text-fg transition-colors duration-[400ms] ease-power2 group-hover:bg-bg">
                        <SocialIcon icon={c.icon} className="size-[18px]" />
                      </span>
                      <ArrowUpRight
                        className="size-5 text-muted transition-transform duration-[600ms] ease-swap group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-micro text-accent">{c.label}</span>
                      <span className="mt-1 block truncate text-lg font-medium text-fg">{c.value}</span>
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal
          delay={0.06}
          className="mt-4 flex flex-col gap-6 rounded-[12px] bg-surface p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="grid gap-3 text-sm text-muted">
            <p className="flex items-start gap-3">
              <MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                Based in {profile.location}, {profile.country} — open to relocating anywhere.
              </span>
            </p>
            <p className="flex items-start gap-3">
              <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              <span>
                Time zone: {profile.timezone.label} ({profile.timezone.offset}) — happy to schedule calls
                across time zones.
              </span>
            </p>
          </div>
          <DownloadCvButton size="lg" className="w-full justify-between lg:w-auto" />
        </Reveal>
      </div>
    </section>
  );
}
