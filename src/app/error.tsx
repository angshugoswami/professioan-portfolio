"use client";

import { RotateCcw } from "lucide-react";
import { useEffect } from "react";

import { ArrowBadge } from "@/components/ui/arrow-badge";
import { profile } from "@/data/portfolio";
import { buttonVariants } from "@/lib/utils";

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section role="alert" className="container-page grid min-h-[100dvh] place-items-center py-32">
      <div className="max-w-xl">
        <p className="inline-flex rounded-full bg-danger-fill px-3 py-1 text-micro text-danger">
          Unexpected error
        </p>
        <h1 className="mt-6 text-h1">Something went wrong.</h1>
        <p className="mt-4 text-lg text-muted">
          Please try again. If it keeps happening, you can reach me at{" "}
          <a
            href={`mailto:${profile.email}`}
            className="font-medium text-accent underline underline-offset-4"
          >
            {profile.email}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => retry()}
          className={buttonVariants({ size: "lg", className: "mt-10" })}
        >
          Try again
          <ArrowBadge icon={RotateCcw} />
        </button>
      </div>
    </section>
  );
}
