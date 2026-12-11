import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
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
          fontSize: 19,
          fontWeight: 700,
          letterSpacing: -1,
          borderRadius: 6,
        }}
      >
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          HH
          <div
            style={{
              width: 5,
              height: 5,
              marginLeft: 1,
              marginBottom: 5,
              background: "#E8400F",
            }}
          />
        </div>
      </div>
    ),
    size,
  );
}
