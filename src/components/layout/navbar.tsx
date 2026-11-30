"use client";

import { AnimatePresence, m } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { DownloadCvButton } from "@/components/ui/download-cv-button";
import { OpenToWorkBadge } from "@/components/ui/open-to-work-badge";
import { SocialIcon } from "@/components/ui/social-icon";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { allNavItems, navItems, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

const sectionIds = allNavItems.map((i) => i.id);

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection(sectionIds);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Mobile menu: lock scroll, Escape closes, focus stays inside, auto-close on desktop.
  useEffect(() => {
    if (!open) return;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>("a, button");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open, close]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-30 border-b pt-[env(safe-area-inset-top)] transition-colors duration-200",
        scrolled || open ? "border-border bg-bg" : "border-transparent bg-bg/0",
      )}
    >
      <nav aria-label="Primary" className="container-page flex h-[4.5rem] items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-3 rounded-[8px] font-semibold text-fg">
          <span
            aria-hidden="true"
            className="grid size-9 place-items-center rounded-[8px] bg-lime text-sm font-semibold text-on-lime"
          >
            SG
          </span>
          <span className="sr-only min-[360px]:not-sr-only">{profile.name}</span>
          <span className="sr-only">, back to top</span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={cn(
                    "relative inline-flex h-11 items-center px-3.5 text-sm font-medium transition-colors duration-[400ms] ease-power2",
                    isActive ? "text-fg" : "text-muted hover:text-fg",
                  )}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute inset-x-3.5 bottom-1.5 h-0.5 origin-left bg-lime transition-transform duration-[600ms] ease-swap",
                      isActive ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1">
          <ThemeToggle />
          {/* Ink tone: the hero owns this view's single lime action. */}
          <DownloadCvButton tone="ink" className="ml-2 hidden h-11 min-h-11 sm:inline-flex" />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-11 place-items-center rounded-[8px] text-fg transition-colors hover:bg-surface active:scale-[0.98] lg:hidden"
          >
            <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
            {open ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-menu"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
            exit={{ opacity: 0, transition: { duration: 0.12, ease: [0.3, 0, 1, 1] } }}
            className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-border bg-bg lg:hidden"
          >
            <div className="container-page py-4">
              <ul className="divide-y divide-border">
                {allNavItems.map((item, i) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={() => setOpen(false)}
                      aria-current={active === item.id ? "location" : undefined}
                      className={cn(
                        "flex min-h-14 items-center justify-between text-lg font-medium transition-colors",
                        active === item.id ? "text-fg" : "text-muted hover:text-fg",
                      )}
                    >
                      {item.label}
                      <span className="text-sm text-accent tabular-nums">0{i + 1}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="mt-4 grid gap-4 border-t border-border pt-6 pb-[env(safe-area-inset-bottom)]">
                <OpenToWorkBadge className="w-fit" />
                <DownloadCvButton className="w-full justify-between" />
                <div className="flex gap-2">
                  {profile.socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith("http") ? "_blank" : undefined}
                      rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                      className="grid size-11 place-items-center rounded-[8px] border border-border text-muted transition-colors hover:text-fg"
                    >
                      <SocialIcon icon={s.icon} className="size-[18px]" />
                      <span className="sr-only">{s.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
