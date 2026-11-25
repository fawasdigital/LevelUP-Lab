import { ImageResponse } from "next/og";

export const alt = "LevelUP Lab, chip-level MacBook and laptop repair across Dubai";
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
          backgroundColor: "#0B1B3F",
          color: "#FFFFFF",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 999,
              backgroundColor: "#1F3F99",
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 28,
              fontWeight: 700,
            }}
          >
            UP
          </div>
          <div
            style={{
              display: "flex",
              marginLeft: 20,
              fontSize: 36,
              fontWeight: 700,
            }}
          >
            LevelUP Lab
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -1.4,
              maxWidth: 980,
            }}
          >
            Bringing dead laptops back to life.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 30,
              color: "#E7EEFF",
            }}
          >
            Chip-level repair across Dubai. Workshop in Dubai
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
