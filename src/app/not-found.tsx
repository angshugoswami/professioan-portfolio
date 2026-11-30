import type { Metadata } from "next";
import Link from "next/link";

import { ArrowBadge } from "@/components/ui/arrow-badge";
import { buttonVariants } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container-page grid min-h-[100dvh] place-items-center py-32">
      <div className="max-w-xl">
        <p className="text-sm font-medium text-accent tabular-nums">404</p>
        <h1 className="mt-4 text-display">
          This page <span className="mark-lime">doesn&apos;t exist</span>.
        </h1>
        <p className="mt-6 text-lg text-muted">
          The link may be broken or the page may have moved. Head back to the portfolio to keep exploring.
        </p>
        <Link href="/" className={buttonVariants({ size: "lg", className: "mt-10" })}>
          Back to portfolio
          <ArrowBadge />
        </Link>
      </div>
    </section>
  );
}
