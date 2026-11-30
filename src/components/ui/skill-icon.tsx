import { Code2 } from "lucide-react";

import { brandIcons } from "@/data/brand-icons";
import { skillIcons } from "@/data/skill-icons";
import { cn } from "@/lib/utils";

/**
 * Decorative icon tile for a skill. Brand logos keep their official colour on
 * a soft tint of the same colour; monochrome logos follow the text colour.
 */
export function SkillIcon({ skill, className }: { skill: string; className?: string }) {
  const spec = skillIcons[skill];
  let color: string | undefined;
  let glyph: React.ReactNode;

  if (spec?.kind === "brand") {
    const brand = brandIcons[spec.name];
    color = brand.hex ?? undefined;
    glyph = (
      <svg viewBox="0 0 24 24" fill="currentColor" className="size-[18px]">
        <path d={brand.path} />
      </svg>
    );
  } else {
    const Icon = spec?.icon ?? Code2;
    color = spec?.tint;
    glyph = <Icon className="size-[18px]" strokeWidth={1.75} />;
  }

  return (
    <span
      aria-hidden="true"
      style={color ? { color, backgroundColor: `color-mix(in oklab, ${color} 14%, transparent)` } : undefined}
      className={cn(
        "grid size-9 shrink-0 place-items-center rounded-[8px] transition-transform duration-[400ms] ease-power2",
        !color && "bg-neutral-fill text-fg",
        className,
      )}
    >
      {glyph}
    </span>
  );
}
