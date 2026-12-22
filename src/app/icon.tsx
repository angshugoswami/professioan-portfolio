import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

/** The site mark: initials on ink, with a lime dot. */
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 12,
        background: "#000",
        color: "#fff",
        fontSize: 30,
        fontWeight: 600,
        letterSpacing: -1,
        position: "relative",
      }}
    >
      SG
      <div
        style={{
          position: "absolute",
          right: 9,
          top: 9,
          width: 10,
          height: 10,
          borderRadius: 5,
          background: "#BBDB48",
        }}
      />
    </div>,
    size,
  );
}
