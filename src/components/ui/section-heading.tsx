import { Reveal } from "@/components/motion/reveal";
import { cn } from "@/lib/utils";

/** tese eyebrow: sentence case, olive accent, number in tabular figures. */
export function Eyebrow({
  index,
  children,
  className,
}: {
  index?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("flex items-center gap-3 text-sm font-medium text-accent", className)}>
      {index && <span className="tabular-nums">{index}</span>}
      {index && <span aria-hidden="true" className="h-px w-6 bg-current opacity-40" />}
      {children}
    </p>
  );
}

export function SectionHeading({
  id,
  index,
  eyebrow,
  title,
  description,
  aside,
  className,
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  aside?: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal
      className={cn(
        "mb-10 grid gap-6 border-t border-border pt-6 md:mb-14 lg:grid-cols-[1fr_1.4fr] lg:gap-12",
        className,
      )}
    >
      <Eyebrow index={index}>{eyebrow}</Eyebrow>
      <div className="flex flex-col gap-4">
        <h2 id={`${id}-title`} className="text-h2 text-fg">
          {title}
        </h2>
        {description && <p className="max-w-2xl text-muted">{description}</p>}
        {aside}
      </div>
    </Reveal>
  );
}
