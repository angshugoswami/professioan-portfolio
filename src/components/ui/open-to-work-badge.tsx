import { openToWork } from "@/data/portfolio";
import { cn } from "@/lib/utils";

/** tese status chip ("healthy" state): pill, flat state fill, dot + label. */
export function OpenToWorkBadge({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full bg-healthy-fill py-1.5 pr-3.5 pl-3 text-sm font-medium text-healthy",
        className,
      )}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-current" />
      {openToWork.badge}
    </span>
  );
}
