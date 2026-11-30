import { ArrowRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

const motion = {
  x: {
    out: "group-hover/btn:translate-x-6",
    in: "-translate-x-6 group-hover/btn:translate-x-0",
  },
  down: {
    out: "group-hover/btn:translate-y-6",
    in: "-translate-y-6 group-hover/btn:translate-y-0",
  },
  up: {
    out: "group-hover/btn:-translate-y-6",
    in: "translate-y-6 group-hover/btn:translate-y-0",
  },
};

/**
 * tese "arrow-badge": a small square inside the button whose icon swaps on
 * hover — the current icon exits and a fresh one enters (swap curve, 600ms).
 */
export function ArrowBadge({
  icon: Icon = ArrowRight,
  axis = "x",
  className,
}: {
  icon?: LucideIcon;
  axis?: keyof typeof motion;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative grid size-8 shrink-0 place-items-center overflow-hidden rounded-[6px] bg-current/10",
        className,
      )}
    >
      <Icon className={cn("size-4 transition-transform duration-[600ms] ease-swap", motion[axis].out)} />
      <Icon
        className={cn("absolute size-4 transition-transform duration-[600ms] ease-swap", motion[axis].in)}
      />
    </span>
  );
}
