"use client";

import { useSyncExternalStore } from "react";

function subscribe(callback: () => void) {
  const id = window.setInterval(callback, 30_000);
  return () => window.clearInterval(id);
}

/** Live local time in the given IANA zone. Renders a stable fallback on the server. */
export function LocalTime({ timeZone, fallback }: { timeZone: string; fallback: string }) {
  const time = useSyncExternalStore(
    subscribe,
    () =>
      new Intl.DateTimeFormat("en-GB", {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date()),
    () => fallback,
  );
  return <time suppressHydrationWarning>{time}</time>;
}
