import { Fragment } from "react";
import { HeroVisual } from "@/components/globe/hero-visual";
import { Arrow } from "@/components/ui/arrow";
import { experience, profile, skillGroups } from "@/data/profile";

const [current] = experience;

/* Skills for the ribbon, all from the CV's skill groups. */
const RIBBON = [
  "React.js",
  "Next.js",
  "TypeScript",
  "Node.js",
  "MongoDB",
  "LLM Integration",
  "AI Agents",
  "Model Context Protocol (MCP)",
  "OAuth 2.1",
  "REST APIs",
  "Data Visualisation",
  "Customer Onboarding",
].filter((s) => skillGroups.some((g) => g.skills.includes(s)));

const facts = [
  {
    d: "M9 4.5V9l3 2 M15.5 9a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z",
    text: profile.experienceLine,
  },
  {
    d: "M9 16s5-4.6 5-8.5a5 5 0 0 0-10 0C4 11.4 9 16 9 16Z M9 9.3a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z",
    text: "India, open to relocate",
  },
  { d: "M2.5 4.5h13v8h-13z M6.5 15.5h5 M9 12.5v3", text: "Remote, hybrid or on-site" },
];

function Ribbon({ hidden }: { hidden?: boolean }) {
  return (
    <ul className="ribbon-track" aria-hidden={hidden || undefined}>
      {RIBBON.map((s) => (
        <li key={s} className="ribbon-item">
          {s}
        </li>
      ))}
    </ul>
  );
}

export function Hero() {
  const [summary] = profile.summary;
  const words = profile.name.split(" ");

  return (
    <section
      id="top"
      className="hero relative flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden"
    >
      <div aria-hidden className="hero-grid" />
      <div className="wrap relative grid flex-1 items-center gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-6">
        <div className="hero-in">
          <p className="hero-status">
            <span className="live-dot live-dot-light" aria-hidden />
            {current.title} at{" "}
            <a href={current.url} target="_blank" rel="noopener" className="text-link">
              {current.company}
            </a>
          </p>
          <h1 className="mt-6">
            <span className="hero-name block">
              {words.map((w, i) => (
                <Fragment key={w}>
                  {i > 0 && " "}
                  <span
                    className="hero-word"
                    style={{ animationDelay: `${120 + i * 110}ms` }}
                  >
                    {w}
                  </span>
                </Fragment>
              ))}
            </span>
            <span className="t-h3 mt-5 block font-medium text-ink">
              {/* Lines break between roles, never inside one. */}
              {profile.title.split(" | ").map((part, i) => (
                <Fragment key={part}>
                  {i > 0 && <span className="hero-sep"> | </span>}
                  <span className="whitespace-nowrap">{part}</span>
                </Fragment>
              ))}
            </span>
          </h1>
          <p className="mt-5 max-w-xl text-muted">{summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.cvPath} download className="btn btn-primary">
              Download CV
              <Arrow />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact
            </a>
          </div>
          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-3 border-t border-rule pt-6">
            {facts.map((f) => (
              <li key={f.text} className="t-small flex items-center gap-2 text-muted">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden
                  className="text-olive"
                >
                  <path
                    d={f.d}
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                {f.text}
              </li>
            ))}
          </ul>
        </div>
        <div className="mx-auto w-full max-w-[19rem] sm:max-w-[26rem] lg:max-w-[34rem]">
          <HeroVisual />
        </div>
      </div>

      <div className="relative border-t border-rule bg-paper/80">
        <div className="wrap flex items-center gap-6 py-4">
          <a
            href="#about-title"
            className="scroll-cue t-micro hidden shrink-0 items-center gap-3 text-muted sm:flex"
          >
            <span className="scroll-cue-line" aria-hidden />
            Scroll
          </a>
          <p className="t-micro shrink-0 text-muted">Core skills</p>
          <div className="ribbon min-w-0 flex-1">
            <div className="ribbon-move">
              <Ribbon />
              <Ribbon hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
