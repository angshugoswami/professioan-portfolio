"use client";

import { useState } from "react";
import { nav, profile } from "@/data/profile";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 bg-white/85 backdrop-blur-md"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="shell flex h-16 items-center justify-between">
        <a
          href="#top"
          className="text-lg font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          {profile.name}
        </a>
        <button
          type="button"
          className="-mr-3 min-h-11 px-3 font-medium md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? "block" : "hidden"} absolute inset-x-0 top-16 bg-white shadow-lg shadow-ink/5 md:static md:block md:bg-transparent md:shadow-none`}
        >
          <ul className="shell flex flex-col py-3 md:w-auto md:flex-row md:gap-8 md:py-0">
            {nav.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className="nav-link block py-3 text-lg md:py-2 md:text-[0.95rem]"
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
