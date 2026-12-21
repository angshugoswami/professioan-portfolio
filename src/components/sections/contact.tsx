import { Chapter } from "@/components/story/chapter";
import { Reveal } from "@/components/ui/motion";
import { chapters, profile } from "@/data/profile";

export function Contact() {
  const { linkedin, github } = profile.links;
  const social = [
    { name: "LinkedIn", url: linkedin },
    { name: "GitHub", url: github },
  ];
  return (
    <Chapter id="contact" side="right" label={chapters.contact} title="Contact">
      <Reveal>
        <p className="mt-6 text-lg">{profile.availability}</p>
        <address className="mt-10 not-italic">
          <a href={`mailto:${profile.email}`} className="email">
            {profile.email}
          </a>
          <p className="mt-6">
            <a href={`tel:${profile.phone.replace(/\s/g, "")}`} className="link">
              {profile.phone}
            </a>
          </p>
          <p className="mt-2 text-soft">{profile.location}</p>
        </address>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${profile.email}`} className="btn btn-primary">
            Email me
          </a>
          {social.map(
            ({ name, url }) =>
              url && (
                <a
                  key={name}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-quiet"
                >
                  {name}
                </a>
              ),
          )}
          <a href={profile.cvPath} download className="btn btn-quiet">
            Download CV
          </a>
        </div>
      </Reveal>
    </Chapter>
  );
}
