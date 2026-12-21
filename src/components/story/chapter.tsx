import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/motion";

/** One step of the story. The 3D shape sits on the side opposite the text. */
export function Chapter({
  id,
  side,
  label,
  title,
  children,
  wide,
}: {
  id: string;
  side: "left" | "right";
  /** Story line above the title. */
  label?: string;
  title: ReactNode;
  children: ReactNode;
  /** Full-width content below the text. */
  wide?: ReactNode;
}) {
  return (
    <section id={id} data-chapter aria-labelledby={`${id}-title`} className="chapter">
      <div className="shell">
        <div className={`chapter-text ${side === "right" ? "lg:ml-auto" : ""}`}>
          <Reveal>
            <h2 id={`${id}-title`}>
              {label && (
                <span className="block text-lg font-medium text-blue">{label}</span>
              )}
              <span className="chapter-title">{title}</span>
            </h2>
          </Reveal>
          {children}
        </div>
        {wide}
      </div>
    </section>
  );
}
