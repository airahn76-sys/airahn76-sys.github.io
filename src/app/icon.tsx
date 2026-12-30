import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const size = {
  width: 32,
  height: 32,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 15,
          background: "#0F172A",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 6,
          fontWeight: 900,
          letterSpacing: "-0.06em",
          border: "2px solid #2563EB",
        }}
      >
        <span style={{ color: "#FFFFFF" }}>K</span>
        <span style={{ color: "#DC2626" }}>M</span>
      </div>
    ),
    {
      ...size,
    }
  );
}
