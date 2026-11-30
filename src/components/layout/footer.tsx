import { ArrowUp } from "lucide-react";

import { ArrowBadge } from "@/components/ui/arrow-badge";
import { SocialIcon } from "@/components/ui/social-icon";
import { allNavItems, profile } from "@/data/portfolio";
import { buttonVariants } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface pt-16 pb-[max(2rem,env(safe-area-inset-bottom))]">
      <div className="container-page">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_auto] md:items-start">
          <div className="max-w-sm">
            <p className="flex items-center gap-3 text-h3 font-semibold text-fg">
              <span
                aria-hidden="true"
                className="grid size-9 place-items-center rounded-[8px] bg-lime text-sm text-on-lime"
              >
                SG
              </span>
              {profile.name}
            </p>
            <p className="mt-4 text-sm text-muted">
              {profile.headline}. Building fast, accessible web products and AI-powered applications — open to
              work worldwide.
            </p>
            <ul className="mt-6 flex gap-2" aria-label="Social links">
              {profile.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target={s.href.startsWith("http") ? "_blank" : undefined}
                    rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="grid size-11 place-items-center rounded-[8px] border border-border text-muted transition-colors duration-[400ms] ease-power2 hover:border-fg hover:text-fg"
                  >
                    <SocialIcon icon={s.icon} className="size-[18px]" />
                    <span className="sr-only">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <p className="text-micro text-accent">Quick links</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-6">
              {allNavItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="inline-flex min-h-11 items-center text-sm text-muted transition-colors hover:text-fg"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <a href="#top" className={buttonVariants({ tone: "outline", className: "self-start" })}>
            Back to top
            <ArrowBadge icon={ArrowUp} axis="up" />
          </a>
        </div>

        <div className="mt-14 flex flex-col gap-2 border-t border-border pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {profile.name}. All rights reserved.</p>
          <p>Built with Next.js, TypeScript and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}
