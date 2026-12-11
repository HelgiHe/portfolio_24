import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#111111",
          color: "#F2F0EB",
          fontSize: 104,
          fontWeight: 700,
          letterSpacing: -6,
          borderRadius: 0,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          HH
          <div
            style={{
              width: 22,
              height: 22,
              marginLeft: 4,
              marginBottom: 26,
              background: "#E8400F",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
