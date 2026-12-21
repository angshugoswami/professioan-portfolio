import { Fragment } from "react";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="top" data-chapter className="relative flex min-h-svh flex-col">
      <div className="shell flex flex-1 flex-col pt-32 pb-10 sm:pt-36">
        <h1>
          <span className="hero-name block">{profile.name}</span>{" "}
          <span className="mt-6 block text-lg font-medium sm:text-2xl">
            {/* Lines break between roles, never inside one. */}
            {profile.title.split(" | ").map((part, i) => (
              <Fragment key={part}>
                {i > 0 && " | "}
                <span className="whitespace-nowrap">{part}</span>
              </Fragment>
            ))}
          </span>
        </h1>
        <p className="mt-4 max-w-xl text-soft">
          {profile.experienceLine}. {profile.availability}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={profile.cvPath} download className="btn btn-primary">
            Download CV
          </a>
          <a href="#contact" className="btn btn-quiet">
            Contact
          </a>
        </div>
      </div>
    </section>
  );
}
