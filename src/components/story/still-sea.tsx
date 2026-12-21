const COLORS = ["#A9D2FB", "#B4BCF9", "#ACE8E3", "#D3E3F8"];

/** The bead sea as plain SVG, for first paint and for devices without WebGL. */
export function StillSea() {
  const beads = [];
  for (let row = 0; row < 9; row++) {
    const near = (row + 1) / 9;
    const gap = 34 + near * 62;
    for (let i = 0; i * gap < 1700; i++) {
      const x = i * gap + (row % 2) * gap * 0.5;
      const y =
        520 + near * near * 340 + Math.sin(x * 0.006 + row * 0.7) * 26 * (0.5 + near);
      beads.push(
        <circle
          key={`${row}-${i}`}
          cx={Math.round(x)}
          cy={Math.round(y)}
          r={Math.round(4 + near * 13)}
          fill={COLORS[(i * 7 + row * 3) % 4]}
          opacity={(0.25 + near * 0.6).toFixed(2)}
        />,
      );
    }
  }
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
    >
      {beads}
    </svg>
  );
}
