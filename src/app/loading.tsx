export default function Loading() {
  return (
    <div role="status" aria-live="polite" className="grid min-h-[100dvh] place-items-center">
      <span className="grid size-12 animate-pulse place-items-center rounded-[8px] bg-lime text-sm font-semibold text-on-lime">
        SG
      </span>
      <span className="sr-only">Loading portfolio…</span>
    </div>
  );
}
