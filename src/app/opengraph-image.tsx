import { readFile } from "node:fs/promises";
import { join } from "node:path";

import { ImageResponse } from "next/og";

import { openToWork, profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.headline}. ${openToWork.badge}.`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Flat tese styling: ink background, hairlines, one lime fill. No gradients or shadows. */
export default async function OpengraphImage() {
  // The original photo, embedded as-is (only cropped by object-fit).
  const photo = await readFile(join(process.cwd(), "public", profile.photo.src));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#000000",
        color: "#ffffff",
        padding: 64,
        fontFamily: "sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          flex: 1,
          paddingRight: 40,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            alignSelf: "flex-start",
            borderRadius: 999,
            padding: "10px 20px",
            fontSize: 24,
            background: "#1E2A12",
            color: "#A9D47C",
          }}
        >
          <div style={{ width: 12, height: 12, borderRadius: 999, background: "#A9D47C" }} />
          {openToWork.badge}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 80, lineHeight: 1.1 }}>{profile.name}</div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 28,
              alignItems: "center",
              gap: 12,
              whiteSpace: "nowrap",
            }}
          >
            <span style={{ color: "#B3B1A8" }}>Full Stack Developer |</span>
            <span style={{ background: "#BBDB48", color: "#000000", padding: "2px 10px", borderRadius: 4 }}>
              Front End Specialist
            </span>
          </div>
          <div
            style={{
              marginTop: 28,
              paddingTop: 24,
              borderTop: "1px solid #33322E",
              fontSize: 24,
              color: "#B3B1A8",
            }}
          >
            React.js · Next.js · JavaScript · Node.js
          </div>
        </div>
      </div>
      <div style={{ display: "flex", position: "relative", alignSelf: "center", width: 380, height: 440 }}>
        <div
          style={{
            position: "absolute",
            left: 14,
            top: 14,
            width: 380,
            height: 440,
            borderRadius: 12,
            background: "#BBDB48",
          }}
        />
        <div
          style={{
            display: "flex",
            width: 380,
            height: 440,
            borderRadius: 12,
            overflow: "hidden",
            border: "1px solid #33322E",
          }}
        >
          <img
            src={photoSrc}
            alt=""
            width={380}
            height={440}
            style={{ objectFit: "cover", objectPosition: "top" }}
          />
        </div>
      </div>
    </div>,
    size,
  );
}
