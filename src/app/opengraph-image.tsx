import { ImageResponse } from "next/og";

export const alt = "Helgi Helgason — Product engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F2F0EB",
          color: "#111111",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 168,
            fontWeight: 700,
            lineHeight: 0.9,
            letterSpacing: -9,
            textTransform: "uppercase",
          }}
        >
          <div style={{ display: "flex" }}>Helgi</div>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            Helgason
            <div
              style={{
                width: 28,
                height: 28,
                marginLeft: 8,
                marginBottom: 14,
                background: "#E8400F",
              }}
            />
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            borderTop: "2px solid #D8D5CE",
            paddingTop: 28,
            fontSize: 28,
            color: "#5A5853",
            textTransform: "uppercase",
            letterSpacing: 1,
          }}
        >
          <div style={{ display: "flex" }}>Product engineer</div>
          <div style={{ display: "flex" }}>Reykjavík, Iceland</div>
        </div>
      </div>
    ),
    size,
  );
}
