"use client";

import { Check, Download } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import { ArrowBadge } from "@/components/ui/arrow-badge";
import { profile } from "@/data/portfolio";
import { buttonVariants, type ButtonTone } from "@/lib/utils";

type Props = {
  tone?: ButtonTone;
  size?: "md" | "lg";
  label?: string;
  className?: string;
};

export function DownloadCvButton({ tone = "lime", size = "md", label = "Download CV", className }: Props) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const t = window.setTimeout(() => setDone(false), 2400);
    return () => window.clearTimeout(t);
  }, [done]);

  return (
    <a
      href={profile.cv.href}
      download={profile.cv.fileName}
      onClick={() => {
        setDone(true);
        toast.success("CV download started", { description: profile.cv.fileName });
      }}
      className={buttonVariants({ tone, size, className })}
    >
      <span aria-live="polite">{done ? "Downloading" : label}</span>
      <span className="sr-only"> (PDF)</span>
      {done ? (
        <span
          aria-hidden="true"
          className="grid size-8 shrink-0 place-items-center rounded-[6px] bg-current/10"
        >
          <Check className="size-4" />
        </span>
      ) : (
        <ArrowBadge icon={Download} axis="down" />
      )}
    </a>
  );
}
