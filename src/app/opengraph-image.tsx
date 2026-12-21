import { ImageResponse } from "next/og";
import { StillSea } from "@/components/story/still-sea";
import { profile } from "@/data/profile";

export const alt = `${profile.name}: ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview, drawn in code at build time. */
export default function Image() {
  const sea = StillSea();
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "100%",
        height: "100%",
        padding: 72,
        background: "#fff",
        color: "#14213D",
      }}
    >
      <svg
        width="1200"
        height="675"
        viewBox="0 0 1600 900"
        style={{ position: "absolute", left: 0, top: -30 }}
      >
        {sea.props.children}
      </svg>
      <div style={{ display: "flex", fontSize: 116, letterSpacing: -5 }}>
        {profile.name}
      </div>
      <div style={{ display: "flex", marginTop: 16, fontSize: 31, color: "#3451D1" }}>
        {profile.title}
      </div>
    </div>,
    size,
  );
}
