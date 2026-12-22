"use client";

import { useEffect, useState } from "react";
import { nav, profile } from "@/data/profile";

export function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  // Marks the section in view, for the underline in the menu.
  useEffect(() => {
    // Each section is labelled by its heading, which carries the menu id.
    const seen = new Map<string, boolean>();
    const idOf = new Map<Element, string>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(idOf.get(e.target) ?? "", e.isIntersecting));
        setCurrent(nav.find((item) => seen.get(item.id))?.id ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id)?.closest("section");
      if (el) {
        idOf.set(el, id);
        observer.observe(el);
      }
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-md"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex h-[4.5rem] items-center justify-between gap-6">
        <a href="#top" className="text-[1.05rem] font-semibold tracking-tight">
          {profile.name}
        </a>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} absolute inset-x-0 top-[4.5rem] border-b border-rule bg-paper md:static md:block md:border-0 md:bg-transparent`}
        >
          <ul className="wrap flex flex-col py-2 md:w-auto md:flex-row md:items-center md:gap-8 md:py-0">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="nav-link block py-3 md:py-0"
                  aria-current={current === item.id ? "location" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href={profile.cvPath}
            download
            className="btn btn-secondary hidden min-h-10 sm:inline-flex"
          >
            Download CV
          </a>
          <button
            type="button"
            className="btn btn-secondary min-h-10 md:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
    </header>
  );
}
