import { ImageResponse } from "next/og";
import { StillGlobe } from "@/components/globe/still-globe";
import { profile } from "@/data/profile";

export const alt = `${profile.name}: ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Social preview, drawn in code at build time. */
export default function Image() {
  const globe = StillGlobe({ size: 560 });
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        background: "#fff",
        color: "#000",
        position: "relative",
      }}
    >
      <svg
        width="620"
        height="620"
        viewBox="0 0 560 560"
        style={{ position: "absolute", right: -90, top: 5 }}
      >
        {globe.props.children}
      </svg>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 72,
          width: 720,
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#5A6E1E" }}>
          Forward Deployed Engineer at tese.io
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 84,
            fontWeight: 600,
            letterSpacing: -3,
          }}
        >
          {profile.name}
        </div>
        <div style={{ display: "flex", marginTop: 20, fontSize: 30, lineHeight: 1.35 }}>
          Full Stack Developer · AI/LLM Integration
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 40,
            alignSelf: "flex-start",
            padding: "12px 22px",
            borderRadius: 10,
            background: "#BBDB48",
            fontSize: 24,
          }}
        >
          Open to remote, hybrid and on-site roles
        </div>
      </div>
    </div>,
    size,
  );
}
