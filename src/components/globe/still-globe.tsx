import { arc, hub, nodes, spherePoints, tilt } from "@/lib/globe";

/** The globe as a still SVG: shown first, and instead of WebGL where it can't run. */
export function StillGlobe({ size = 560 }: { size?: number }) {
  const c = size / 2;
  const r = size * 0.405;
  const at = (p: [number, number, number]) => {
    const [x, y, z] = tilt(p);
    return { x: c + x * r, y: c - y * r, z };
  };
  const dots = spherePoints(1100)
    .map(at)
    .filter((p) => p.z > 0);
  const lines = nodes.map((n) =>
    arc(hub, n, 40)
      .map(at)
      .map((p, i) => `${i ? "L" : "M"}${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(""),
  );
  const marks = [hub, ...nodes].map(at).filter((p) => p.z > 0);

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className="h-full w-full" aria-hidden>
      {dots.map((p, i) => (
        <circle
          key={i}
          cx={p.x.toFixed(1)}
          cy={p.y.toFixed(1)}
          r={1.5}
          fill="#000"
          opacity={(0.12 + p.z * 0.4).toFixed(2)}
        />
      ))}
      {lines.map((d) => (
        <path key={d} d={d} fill="none" stroke="#000" strokeOpacity="0.28" />
      ))}
      {marks.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r={i ? 6 : 9} fill="#BBDB48" />
          <circle cx={p.x} cy={p.y} r={i ? 2.5 : 3.5} fill="#000" />
        </g>
      ))}
    </svg>
  );
}
