import { ImageResponse } from "next/og";

export const alt = "Rahul Biswas, Full Stack & Game Developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#f3efe6", color: "#141414", padding: 72, fontFamily: "serif" }}>
        <div style={{ fontSize: 28, letterSpacing: 4, textTransform: "uppercase", color: "#d93a15" }}>Portfolio</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, lineHeight: 1 }}>Rahul Biswas</div>
          <div style={{ fontSize: 48, marginTop: 24 }}>Full-stack &amp; game developer</div>
        </div>
        <div style={{ fontSize: 28, color: "#6d6a62" }}>rahulxiao.cloud</div>
      </div>
    ),
    size,
  );
}
