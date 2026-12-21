import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** Three beads from the 3D scene. */
export default function Icon() {
  return new ImageResponse(
    <div style={{ display: "flex", width: "100%", height: "100%" }}>
      <svg width="64" height="64" viewBox="0 0 64 64">
        <circle cx="24" cy="24" r="20" fill="#8090F5" />
        <circle cx="46" cy="42" r="15" fill="#78BDFA" />
        <circle cx="18" cy="51" r="9" fill="#FFB394" />
      </svg>
    </div>,
    size,
  );
}
