import { cn } from "@/lib/utils";

/** tese tag: pill radius, neutral state fill, micro type. */
export function Tag({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full bg-neutral-fill px-2.5 py-1 text-micro text-neutral-text",
        className,
      )}
    >
      {children}
    </span>
  );
}
