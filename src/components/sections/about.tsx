import { Reveal, Tilt } from "@/components/ui/motion";
import { experience, profile } from "@/data/profile";

const [current] = experience;

/* Every fact below is from the CV. */
const facts = [
  { term: "Experience", value: "3 years" },
  { term: "Current role", value: `${current.title}, ${current.company}` },
  { term: "Work modes", value: "Remote, hybrid or on-site" },
  { term: "Relocation", value: "Within India and internationally" },
];

export function About() {
  return (
    <section aria-labelledby="about-title" className="section border-t border-rule">
      <div className="wrap grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <Reveal>
          <h2 id="about-title" className="t-h1">
            About
          </h2>
          <div className="mt-6 space-y-4 text-muted">
            {profile.summary.slice(1).map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-4 text-muted">{profile.availability}</p>
        </Reveal>
        <Reveal index={1} variant="deal">
          <Tilt max={4}>
            <dl className="panel grid sm:grid-cols-2">
              {facts.map((f, i) => (
                <div
                  key={f.term}
                  className={`p-6 ${i > 0 ? "border-t border-rule" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 ? "sm:border-l" : ""}`}
                >
                  <dt className="t-micro text-muted">{f.term}</dt>
                  <dd className="mt-2 t-h3">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Tilt>
        </Reveal>
      </div>
    </section>
  );
}
