import { Clock, Globe2 } from "lucide-react";

import { Reveal } from "@/components/motion/reveal";
import { ArrowBadge } from "@/components/ui/arrow-badge";
import { LocalTime } from "@/components/ui/local-time";
import { openToWork, profile, workModes } from "@/data/portfolio";
import { buttonVariants } from "@/lib/utils";

/** Ink band (tese bg-inverse) with this view's single lime action. */
export function Availability() {
  return (
    <section id="availability" aria-labelledby="availability-title" className="section-y">
      <div className="container-page">
        <Reveal className="rounded-[12px] bg-band p-6 text-band-fg sm:p-12 lg:p-16">
          <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <div>
              <p className="flex items-center gap-3 text-sm font-medium text-band-muted">
                <span className="tabular-nums">07</span>
                <span aria-hidden="true" className="h-px w-6 bg-current opacity-40" />
                Availability
              </p>
              <h2 id="availability-title" className="mt-6 text-h2">
                {openToWork.headline}
              </h2>
              <p className="mt-5 max-w-xl text-lg text-band-muted">{openToWork.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-band-muted">
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true" className="size-2 rounded-full bg-lime" />
                  <span className="font-medium text-band-fg">{openToWork.badge}</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <Clock className="size-4" aria-hidden="true" />
                  Local time in {profile.country}:{" "}
                  <span className="font-medium text-band-fg tabular-nums">
                    <LocalTime timeZone={profile.timezone.iana} fallback="--:--" />
                  </span>{" "}
                  {profile.timezone.label}
                </span>
              </div>
            </div>

            <div>
              <ul className="grid grid-cols-2 border-t border-l border-band-border">
                {workModes.map((w) => {
                  const Icon = w.icon;
                  return (
                    <li key={w.title} className="border-r border-b border-band-border p-4 sm:p-5">
                      <Icon className="size-5 text-band-muted" aria-hidden="true" />
                      <p className="mt-4 font-medium">{w.title}</p>
                      <p className="mt-1 text-sm text-band-muted">{w.description}</p>
                    </li>
                  );
                })}
              </ul>
              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
                <a href="#contact" className={buttonVariants({ tone: "lime", size: "lg" })}>
                  Let&apos;s talk opportunities
                  <ArrowBadge />
                </a>
                <p className="inline-flex items-center gap-2 text-sm text-band-muted">
                  <Globe2 className="size-4" aria-hidden="true" />
                  Any country · Visa sponsorship welcome
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
