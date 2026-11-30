import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      "font-size": [{ text: ["display", "h1", "h2", "h3", "micro"] }],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** tese button tones. Lime = the one primary action per view. */
export type ButtonTone = "lime" | "ink" | "outline" | "outline-band";
type ButtonSize = "md" | "lg";

const base =
  "group/btn relative inline-flex min-h-12 select-none items-center justify-center gap-3 whitespace-nowrap rounded-[var(--radius-control)] font-medium transition-[background-color,border-color,color,transform] duration-[400ms] ease-power2 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const tones: Record<ButtonTone, string> = {
  lime: "bg-lime text-on-lime hover:bg-lime-hover",
  ink: "bg-inverse text-on-inverse hover:opacity-90",
  outline: "border border-fg/20 text-fg hover:border-fg",
  "outline-band": "border border-band-fg/30 text-band-fg hover:border-band-fg",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-12 pl-5 pr-2 text-[0.9375rem]",
  lg: "h-14 pl-6 pr-2.5 text-base",
};

export function buttonVariants({
  tone = "lime",
  size = "md",
  className,
}: { tone?: ButtonTone; size?: ButtonSize; className?: string } = {}) {
  return cn(base, tones[tone], sizes[size], className);
}
