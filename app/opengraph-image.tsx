import { ImageResponse } from "next/og";

export const alt = "Supreme Produce Group, wholesale produce in Davie, Florida";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#f4f0e6",
          color: "#24382e",
          display: "flex",
          flexDirection: "column",
          height: "100%",
          justifyContent: "space-between",
          padding: "72px",
          width: "100%",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: "0.14em", textTransform: "uppercase" }}>
          Wholesale · Davie, Florida
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.05 }}>
          Supreme Produce Group
        </div>
        <div style={{ fontSize: 32 }}>Caribbean and specialty produce. Inquiry only.</div>
      </div>
    ),
    size,
  );
}
