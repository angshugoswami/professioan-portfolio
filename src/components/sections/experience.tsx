"use client";

import { m, useInView, useScroll, useSpring, useTransform } from "framer-motion";
import { type ReactNode, useRef } from "react";
import { OnboardingScene } from "@/components/scenes/onboarding-scene";
import { ProductsScene } from "@/components/scenes/products-scene";
import { Reveal } from "@/components/ui/motion";
import { SectionHeader } from "@/components/ui/section-header";
import { experience, type Role, sections } from "@/data/profile";

/** One presentation scene per role, in the same order as the roles. */
const scenes: ReactNode[] = [<OnboardingScene key="a" />, <ProductsScene key="b" />];

const MONTHS =
  "January February March April May June July August September October November December".split(
    " ",
  );

/** "3 years", "1 year 4 months" and so on, for a finished role. */
function duration(role: Role) {
  if (role.end === "Present") return null;
  const at = (s: string) => {
    const [month, year] = s.split(" ");
    return Number(year) * 12 + MONTHS.indexOf(month);
  };
  const total = at(role.end) - at(role.start);
  const y = Math.floor(total / 12);
  const mo = total % 12;
  const part = (n: number, w: string) => (n ? `${n} ${w}${n > 1 ? "s" : ""}` : "");
  return [part(y, "year"), part(mo, "month")].filter(Boolean).join(" ");
}

const short = (s: string) => s.replace(/^(\w{3})\w*/, "$1");

function RoleItem({ role, index }: { role: Role; index: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useInView(ref, { once: true, margin: "0px 0px -45% 0px" });
  const current = role.end === "Present";
  const length = duration(role);

  return (
    <li
      ref={ref}
      className={`role relative pl-10 sm:pl-14 ${reached ? "is-reached" : ""}`}
    >
      <span aria-hidden className={`role-node ${current ? "is-current" : ""}`} />
      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        <div>
          <Reveal variant="flip">
            <div className="flex flex-wrap items-center gap-2">
              {current ? (
                <span className="chip chip-ok">Now</span>
              ) : (
                <span className="chip bg-surface text-muted">{role.label}</span>
              )}
              <span className="t-micro tabular-nums text-muted">
                {short(role.start)} to {current ? "present" : short(role.end)}
                {length && <> · {length}</>}
              </span>
            </div>
            <div className="mt-5 flex items-start gap-4">
              <span aria-hidden className={`role-mark ${current ? "is-current" : ""}`}>
                {role.mark}
              </span>
              <div>
                <h3 className="t-h2">{role.title}</h3>
                <p className="mt-1">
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
              </div>
            </div>
          </Reveal>

          <ul className="ticks mt-7 space-y-3.5 text-muted">
            {role.points.map((p, i) => (
              <Reveal as="li" key={p} index={i + 1}>
                {p}
              </Reveal>
            ))}
          </ul>

          <Reveal index={2} className="mt-7 border-t border-rule pt-5">
            <p className="t-micro text-muted">Worked with</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {role.stack.map((s) => (
                <li key={s} className="tag">
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal index={1} variant="deal" className="self-start lg:sticky lg:top-28">
          {scenes[index]}
          <p className="t-small mt-3 text-subtle">{role.scene}</p>
        </Reveal>
      </div>
    </li>
  );
}

export function Experience() {
  const { title, description, facts } = sections.experience;
  const list = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({
    target: list,
    offset: ["start 65%", "end 60%"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 28, mass: 0.4 });
  const top = useTransform(progress, (v) => `${v * 100}%`);

  return (
    <section aria-labelledby="experience" className="section">
      <div className="wrap">
        <SectionHeader id="experience" title={title} description={description} />

        <dl className="mb-16 grid grid-cols-2 overflow-hidden rounded-xl border border-rule lg:mb-20 lg:grid-cols-4">
          {facts.map((f, i) => (
            <Reveal
              key={f.value}
              index={i}
              variant="deal"
              className={`fact p-5 sm:p-6 ${i % 2 ? "border-l border-rule" : ""} ${i >= 2 ? "border-t border-rule lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
            >
              <dt className="t-small order-2 mt-1.5 text-muted">{f.label}</dt>
              <dd className="order-1 text-xl font-semibold tracking-tight sm:text-2xl">
                {f.value}
              </dd>
            </Reveal>
          ))}
        </dl>

        <ol ref={list} className="relative space-y-20 md:space-y-28">
          {/* The career line: fills as you scroll, with a marker at its tip */}
          <span aria-hidden className="career-line">
            <m.span className="career-fill" style={{ scaleY: progress }} />
            <m.span className="career-tip" style={{ top }} />
          </span>
          {experience.map((role, i) => (
            <RoleItem key={role.company} role={role} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}
