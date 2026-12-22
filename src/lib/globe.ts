/**
 * Geometry for the hero globe, shared by the WebGL scene, its SVG fallback
 * and the social preview image. Points sit on a unit sphere.
 */
type Vec3 = [number, number, number];

const GOLDEN = Math.PI * (3 - Math.sqrt(5));

export function spherePoints(count: number): Vec3[] {
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const r = Math.sqrt(1 - y * y);
    return [Math.cos(i * GOLDEN) * r, y, Math.sin(i * GOLDEN) * r];
  });
}

const fromAngles = (lat: number, lon: number): Vec3 => {
  const a = (lat * Math.PI) / 180;
  const b = (lon * Math.PI) / 180;
  return [Math.cos(a) * Math.sin(b), Math.sin(a), Math.cos(a) * Math.cos(b)];
};

/** One hub and the systems connected to it. Abstract: not real places. */
export const hub = fromAngles(32, -8);
export const nodes: Vec3[] = [
  fromAngles(54, 48),
  fromAngles(6, -40),
  fromAngles(-30, 4),
  fromAngles(-14, 58),
  fromAngles(22, 84),
  fromAngles(-44, 40),
];

/** Points along the great circle from a to b, lifted off the surface mid-way. */
export function arc(a: Vec3, b: Vec3, steps = 64, lift = 0.3): Vec3[] {
  const dot = Math.min(Math.max(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1), 1);
  const angle = Math.acos(dot);
  const sin = Math.sin(angle) || 1;
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const wa = Math.sin((1 - t) * angle) / sin;
    const wb = Math.sin(t * angle) / sin;
    const h = 1 + lift * Math.sin(t * Math.PI);
    return [
      (a[0] * wa + b[0] * wb) * h,
      (a[1] * wa + b[1] * wb) * h,
      (a[2] * wa + b[2] * wb) * h,
    ];
  });
}

/** Turns the globe to its resting angle for a still drawing. */
export function tilt([x, y, z]: Vec3, turn = -0.5, lean = 0.32): Vec3 {
  const x1 = x * Math.cos(turn) + z * Math.sin(turn);
  const z1 = -x * Math.sin(turn) + z * Math.cos(turn);
  const y2 = y * Math.cos(lean) - z1 * Math.sin(lean);
  const z2 = y * Math.sin(lean) + z1 * Math.cos(lean);
  return [x1, y2, z2];
}
