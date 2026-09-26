import { ImageResponse } from "next/og";

export const alt = "Supreme Produce Group, wholesale produce in Davie, Florida";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#ddd0b8",
          color: "#12110f",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "flex",
            border: "2px solid #1f6b4a",
            color: "#1f6b4a",
            fontSize: 22,
            fontWeight: 700,
            letterSpacing: "0.12em",
            padding: "8px 12px",
            textTransform: "uppercase",
            width: "auto",
          }}
        >
          Wholesale only
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 68,
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.02,
            textTransform: "uppercase",
          }}
        >
          Supreme Produce Group
        </div>
        <div style={{ fontSize: 28, color: "#2c2822" }}>
          Grow. Pack. Deliver. Inquiry only.
        </div>
      </div>
    ),
    size,
  );
}
