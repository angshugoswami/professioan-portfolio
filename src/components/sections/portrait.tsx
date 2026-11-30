import { Code2, LayoutGrid } from "lucide-react";
import Image from "next/image";

import { profile } from "@/data/portfolio";

/**
 * Presents the original photo untouched — only cropping (object-position),
 * a 12px container mask, a hairline frame and a flat lime block behind it.
 * The 4:4.6 crop also keeps the source image's corner watermark out of frame.
 */
export function Portrait() {
  return (
    <div className="relative mx-auto w-full max-w-[26rem] lg:max-w-none">
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-3 translate-y-3 rounded-[12px] bg-lime"
      />

      <div className="relative rounded-[12px] border border-border bg-bg p-2">
        <div className="relative aspect-[4/4.6] overflow-hidden rounded-[8px] bg-media">
          <Image
            src={profile.photo.src}
            alt={profile.photo.alt}
            fill
            priority
            fetchPriority="high"
            sizes="(min-width: 1280px) 460px, (min-width: 1024px) 38vw, (min-width: 640px) 26rem, 90vw"
            className="object-cover object-top"
          />
        </div>

        <div className="absolute top-8 -left-3 flex items-center gap-3 rounded-[8px] border border-border bg-bg px-3.5 py-2.5 sm:-left-8">
          <span className="grid size-8 place-items-center rounded-[6px] bg-surface text-accent">
            <Code2 className="size-4" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-medium text-fg tabular-nums">2.5+ years</span>
            <span className="block text-micro font-normal text-muted">React.js · Next.js</span>
          </span>
        </div>
        <div className="absolute -right-3 bottom-10 flex items-center gap-3 rounded-[8px] border border-border bg-bg px-3.5 py-2.5 sm:-right-8">
          <span className="grid size-8 place-items-center rounded-[6px] bg-surface text-accent">
            <LayoutGrid className="size-4" aria-hidden="true" />
          </span>
          <span className="leading-tight">
            <span className="block text-sm font-medium text-fg">6 domains</span>
            <span className="block text-micro font-normal text-muted">EdTech · OTT · ESG</span>
          </span>
        </div>
      </div>
    </div>
  );
}
