import type { ChartColor } from "@/data/types";
import { cn } from "@/lib/utils";

const chart = (n: ChartColor) => `var(--tese-color-chart-${n})`;

/**
 * Code-only "product window" artwork. Flat media-fallback fill, hairlines and
 * tese categorical chart colours — no gradients, glows or shadows.
 */
export function ProjectMockup({
  palette,
  variant = "dashboard",
  className,
}: {
  palette: [ChartColor, ChartColor];
  variant?: "dashboard" | "chat";
  className?: string;
}) {
  const [a, b] = palette.map(chart);
  return (
    <div aria-hidden="true" className={cn("relative h-full w-full overflow-hidden bg-media", className)}>
      <div className="absolute inset-x-[8%] top-[12%] bottom-[-6%] overflow-hidden rounded-t-[8px] border border-border bg-bg transition-transform duration-500 ease-settle group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 border-b border-border px-3 py-2">
          <span className="size-2 rounded-full bg-grid" />
          <span className="size-2 rounded-full bg-grid" />
          <span className="size-2 rounded-full bg-grid" />
          <span className="ml-3 h-2 w-1/3 rounded-full bg-surface" />
        </div>
        {variant === "chat" ? (
          <div className="space-y-2.5 p-4">
            <div className="ml-auto h-6 w-1/2 rounded-[6px] bg-surface" />
            <div className="h-2.5 w-4/5 rounded-full bg-grid" />
            <div className="h-2.5 w-3/5 rounded-full bg-grid" />
            <div className="flex gap-2 pt-1">
              <span className="h-5 w-16 rounded-full" style={{ background: a, opacity: 0.85 }} />
              <span className="h-5 w-20 rounded-full" style={{ background: b, opacity: 0.85 }} />
            </div>
            <div className="ml-auto h-6 w-2/5 rounded-[6px] bg-surface" />
            <div className="h-2.5 w-3/4 rounded-full bg-grid" />
            <div className="mt-3 flex h-8 items-center gap-2 rounded-[6px] border border-border px-2">
              <span className="h-2 flex-1 rounded-full bg-grid" />
              <span className="size-5 rounded-[4px] bg-lime" />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-2.5 p-4">
            <div className="col-span-3 h-2.5 w-1/3 rounded-full bg-grid" />
            {[0, 1, 2].map((i) => (
              <div key={i} className="h-11 rounded-[6px] border border-border p-2">
                <div className="h-1.5 w-1/2 rounded-full bg-grid" />
                <div
                  className="mt-2 h-2 rounded-full"
                  style={{ width: `${55 + i * 15}%`, background: i % 2 ? b : a }}
                />
              </div>
            ))}
            <div className="col-span-2 flex h-20 items-end gap-1.5 rounded-[6px] border border-border p-2">
              {[40, 65, 50, 80, 60, 90, 72].map((h, i) => (
                <span key={i} className="flex-1 rounded-t-[2px]" style={{ height: `${h}%`, background: a }} />
              ))}
            </div>
            <div className="grid h-20 place-items-center rounded-[6px] border border-border">
              <div
                className="size-12 rounded-full"
                style={{
                  background: `conic-gradient(${a} 0 62%, ${b} 62% 85%, var(--tese-color-chart-grid) 85%)`,
                  mask: "radial-gradient(circle, transparent 45%, #000 46%)",
                }}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
