"use client";

import { domAnimation, LazyMotion, MotionConfig } from "framer-motion";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange>
      {/* LazyMotion + `m` keep the bundle small; reducedMotion="user" removes spatial motion. */}
      <LazyMotion features={domAnimation} strict>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </LazyMotion>
      <Toaster
        position="bottom-center"
        toastOptions={{
          className:
            "!rounded-[8px] !border !border-border !bg-bg !text-fg !shadow-none !font-sans [&_[data-description]]:!text-muted",
        }}
      />
    </ThemeProvider>
  );
}
