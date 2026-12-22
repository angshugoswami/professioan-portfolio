import { Field } from "@/components/field/field";
import { Arrow } from "@/components/ui/arrow";
import { Reveal } from "@/components/ui/motion";
import { profile, sections } from "@/data/profile";

export function Contact() {
  const social = [
    { name: "LinkedIn", url: profile.links.linkedin },
    { name: "GitHub", url: profile.links.github },
  ].filter((s): s is { name: string; url: string } => Boolean(s.url));

  return (
    <section
      aria-labelledby="contact"
      className="relative overflow-hidden bg-ink text-paper"
    >
      <Field />
      <div className="wrap relative py-20 md:py-28">
        <Reveal>
          <p className="t-micro text-lime">{sections.contact.title}</p>
          <h2 id="contact" className="t-h1 mt-4 max-w-2xl text-paper">
            {profile.availability}
          </h2>
          <address className="mt-12 grid gap-8 not-italic md:grid-cols-3">
            <div className="md:col-span-3">
              <p className="t-micro text-white/60">Email</p>
              <a
                href={`mailto:${profile.email}`}
                className="mt-2 inline-block break-words text-[clamp(1.2rem,5vw,2.75rem)] font-semibold tracking-tight underline decoration-white/25 underline-offset-8 transition-colors duration-200 hover:decoration-lime"
              >
                {profile.email}
              </a>
            </div>
            <div>
              <p className="t-micro text-white/60">Phone</p>
              <a
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="mt-2 inline-block"
              >
                {profile.phone}
              </a>
            </div>
            <div>
              <p className="t-micro text-white/60">Location</p>
              <p className="mt-2">{profile.location}</p>
            </div>
          </address>
          <div className="mt-12 flex flex-wrap gap-3">
            <a href={`mailto:${profile.email}`} className="btn btn-primary">
              Email me
              <Arrow />
            </a>
            {social.map((s) => (
              <a
                key={s.name}
                href={s.url}
                className="btn btn-on-ink"
                target="_blank"
                rel="noopener"
              >
                {s.name}
              </a>
            ))}
            <a href={profile.cvPath} download className="btn btn-on-ink">
              Download CV
            </a>
          </div>
        </Reveal>
      </div>
      <footer className="relative border-t border-white/15 bg-ink">
        <div className="wrap t-small flex flex-wrap justify-between gap-4 py-6 text-white/60">
          <p>© 2026 {profile.name}</p>
          <p>Built with Next.js and React Three Fiber</p>
        </div>
      </footer>
    </section>
  );
}
