import { Reveal } from "./motion";

/** The heading of one section: an h2 and one muted line about what it holds. */
export function SectionHeader({
  id,
  title,
  description,
}: {
  id: string;
  title: string;
  description?: string;
}) {
  return (
    <Reveal variant="flip" className="mb-10 max-w-2xl md:mb-14">
      <h2 id={id} className="t-h1">
        {title}
      </h2>
      {description && <p className="mt-3 text-muted">{description}</p>}
    </Reveal>
  );
}
