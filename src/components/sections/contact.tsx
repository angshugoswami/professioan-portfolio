import { Field } from "@/components/field/field";
import { Arrow } from "@/components/ui/arrow";
import { Reveal, Tilt } from "@/components/ui/motion";
import { nav, profile, sections } from "@/data/profile";
import { CopyEmail, LocalTime } from "./contact-parts";

const icon = {
  mail: "M2.5 4.5h13v9h-13z M2.5 5l6.5 5 6.5-5",
  phone:
    "M4 2.5h2.5l1.2 3-1.6 1.1a8 8 0 0 0 4.3 4.3l1.1-1.6 3 1.2V13a1.5 1.5 0 0 1-1.5 1.5A11 11 0 0 1 2.5 4 1.5 1.5 0 0 1 4 2.5Z",
  link: "M3 6.5h2.5V15H3z M4.25 3.2a.1.1 0 1 0 0 .2.1.1 0 0 0 0-.2Z M8 15V6.5h2.4v1.2c.5-.8 1.4-1.4 2.6-1.4 1.9 0 3 1.2 3 3.4V15h-2.5v-4.8c0-1-.4-1.6-1.3-1.6S10.5 9.3 10.5 10.3V15z",
  file: "M4.5 2.5h6l3 3v10h-9z M10.5 2.5v3h3 M9 8v5 M7 11l2 2 2-2",
  pin: "M9 16s5-4.6 5-8.5a5 5 0 0 0-10 0C4 11.4 9 16 9 16Z M9 9.3a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z",
};

function Icon({ d }: { d: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden>
      <path
        d={d}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const MODES = ["Remote", "Hybrid", "On-site", "Relocation: India and international"];

export function Contact() {
  const { email, phone, location, cvPath, links } = profile;
  const [lead, ...rest] = profile.availability.split(". ");
  const rows = [
    {
      key: "email",
      label: "Email",
      value: email,
      href: `mailto:${email}`,
      d: icon.mail,
      copy: true,
    },
    {
      key: "phone",
      label: "Phone",
      value: phone,
      href: `tel:${phone.replace(/\s/g, "")}`,
      d: icon.phone,
    },
    ...(links.linkedin
      ? [
          {
            key: "in",
            label: "LinkedIn",
            value: "View profile",
            href: links.linkedin,
            d: icon.link,
            external: true,
          },
        ]
      : []),
    ...(links.github
      ? [
          {
            key: "gh",
            label: "GitHub",
            value: "View profile",
            href: links.github,
            d: icon.link,
            external: true,
          },
        ]
      : []),
    {
      key: "cv",
      label: "CV",
      value: "Download PDF",
      href: cvPath,
      d: icon.file,
      download: true,
    },
  ];

  return (
    <section
      aria-labelledby="contact"
      className="relative overflow-hidden bg-ink text-paper"
    >
      <Field />
      <div className="wrap relative grid grid-cols-[minmax(0,1fr)] gap-14 py-20 md:py-28 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-16">
        <div>
          <Reveal variant="flip">
            <p className="t-micro text-lime">{sections.contact.title}</p>
            <h2
              id="contact"
              className="mt-4 text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.08] font-semibold tracking-tight"
            >
              {lead}.
            </h2>
            <p className="mt-4 max-w-lg text-lg text-white/70">{rest.join(". ")}</p>
            <ul className="mt-7 flex flex-wrap gap-2" aria-label="Work modes">
              {MODES.map((mode) => (
                <li key={mode} className="chip chip-dark">
                  {mode}
                </li>
              ))}
            </ul>
          </Reveal>

          <ul className="mt-12 border-t border-white/15">
            {rows.map((row, i) => (
              <Reveal as="li" key={row.key} index={i} className="contact-row">
                <span className="contact-icon">
                  <Icon d={row.d} />
                </span>
                <span className="t-micro hidden w-20 shrink-0 text-white/60 sm:block">
                  {row.label}
                </span>
                <a
                  href={row.href}
                  className="contact-link min-w-0 flex-1 text-[0.95rem] font-medium break-words sm:truncate sm:text-base"
                  {...("external" in row && row.external
                    ? { target: "_blank", rel: "noopener" }
                    : {})}
                  {...("download" in row && row.download ? { download: true } : {})}
                >
                  {row.key === "email" ? (
                    <>
                      {email.split("@")[0]}@<wbr />
                      {email.split("@")[1]}
                    </>
                  ) : (
                    row.value
                  )}
                </a>
                {"copy" in row && row.copy ? (
                  <CopyEmail email={email} />
                ) : (
                  <span aria-hidden className="contact-arrow">
                    ↗
                  </span>
                )}
              </Reveal>
            ))}
          </ul>
          <p className="t-small mt-6 text-white/60">{sections.contact.description}</p>
        </div>

        <Reveal index={1} variant="deal" className="self-center">
          <div className="card-stage">
            <Tilt max={9}>
              <div className="biz-card">
                <div className="flex items-start justify-between">
                  <span className="biz-mark">SG</span>
                  <span className="chip chip-ok">Open to roles</span>
                </div>
                <p className="mt-10 text-2xl font-semibold tracking-tight">
                  {profile.name}
                </p>
                <p className="t-small mt-1.5 text-white/70">{profile.title}</p>
                <dl className="mt-8 grid gap-3 border-t border-white/15 pt-6 text-sm">
                  <div className="flex items-center gap-3">
                    <dt className="sr-only">Email</dt>
                    <Icon d={icon.mail} />
                    <dd className="truncate">{email}</dd>
                  </div>
                  <div className="flex items-center gap-3">
                    <dt className="sr-only">Location</dt>
                    <Icon d={icon.pin} />
                    <dd>{location}</dd>
                  </div>
                  <div className="flex items-center gap-3 text-white/70">
                    <dt className="sr-only">Local time</dt>
                    <dd>
                      <LocalTime />
                    </dd>
                  </div>
                </dl>
              </div>
            </Tilt>
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${email}`} className="btn btn-primary">
              Email me
              <Arrow />
            </a>
            <a href={cvPath} download className="btn btn-on-ink">
              Download CV
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="relative border-t border-white/15 bg-ink">
        <div className="wrap grid gap-8 py-10 sm:grid-cols-[1fr_auto] sm:items-start">
          <div>
            <p className="font-semibold">{profile.name}</p>
            <p className="t-small mt-1 text-white/60">{profile.title}</p>
          </div>
          <nav aria-label="Footer">
            <ul className="t-small flex flex-wrap gap-x-6 gap-y-2 text-white/70">
              {nav.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="footer-link">
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#top" className="footer-link text-lime">
                  Back to top ↑
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <div className="wrap t-small flex flex-wrap justify-between gap-4 border-t border-white/10 py-5 text-white/50">
          <p>© 2026 {profile.name}</p>
          <p>Built with Next.js and React Three Fiber</p>
        </div>
      </footer>
    </section>
  );
}
