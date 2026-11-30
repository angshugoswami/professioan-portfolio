"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { cn } from "@/lib/utils";

/** Icon state follows the `.dark` class set before paint — no flash, no hydration mismatch. */
export function ThemeToggle({ className }: { className?: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className={cn(
        "relative grid size-11 place-items-center overflow-hidden rounded-[var(--radius-control)] text-muted transition-colors duration-[400ms] ease-power2 hover:bg-surface hover:text-fg active:scale-[0.98]",
        className,
      )}
    >
      <span className="sr-only">Toggle colour theme</span>
      <Sun
        aria-hidden="true"
        className="absolute size-[18px] transition-[transform,opacity] duration-[600ms] ease-swap dark:translate-y-6 dark:opacity-0"
      />
      <Moon
        aria-hidden="true"
        className="absolute size-[18px] -translate-y-6 opacity-0 transition-[transform,opacity] duration-[600ms] ease-swap dark:translate-y-0 dark:opacity-100"
      />
    </button>
  );
}
