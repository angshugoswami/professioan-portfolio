import { Fragment } from "react";
import { HeroVisual } from "@/components/globe/hero-visual";
import { Arrow } from "@/components/ui/arrow";
import { profile } from "@/data/profile";

export function Hero() {
  const [current] = profile.summary;
  return (
    <section id="top" className="overflow-hidden">
      <div className="wrap grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.1fr_1fr] lg:gap-6 lg:py-24">
        <div className="hero-in">
          <p className="eyebrow">Forward Deployed Engineer at tese.io</p>
          <h1 className="mt-5">
            <span className="t-display block">{profile.name}</span>
            <span className="t-h3 mt-5 block text-ink">
              {/* Lines break between roles, never inside one. */}
              {profile.title.split(" | ").map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && <span className="text-subtle"> | </span>}
                  <span className="whitespace-nowrap">{part}</span>
                </Fragment>
              ))}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-muted">{current}</p>
          <p className="mt-6">
            <span className="chip chip-ok">Open to remote, hybrid and on-site roles</span>
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.cvPath} download className="btn btn-primary">
              Download CV
              <Arrow />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact
            </a>
          </div>
        </div>
        <div className="mx-auto w-full max-w-[19rem] sm:max-w-[26rem] lg:max-w-[34rem]">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
