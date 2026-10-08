import { ImageResponse } from "next/og";

export const alt = "Chorlton Roofing — roofers in South Manchester, open 24 hours";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "#0c0f11",
          color: "#f6f2ea",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, color: "#c97b42" }}>
          CHORLTON ROOFING · OPEN 24 HOURS
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 104, fontWeight: 800, lineHeight: 0.95 }}>
          <span>MANCHESTER RAIN</span>
          <span>FINDS EVERY GAP.</span>
          <span style={{ color: "#e5a06a", fontStyle: "italic", fontWeight: 400 }}>We find it first.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 30, color: "#c3c9cc" }}>
          <span>07535 306120</span>
          <span>Rated 5.0 on Google</span>
        </div>
      </div>
    ),
    size,
  );
}
