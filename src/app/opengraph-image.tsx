import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name}: building intelligent systems`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Concentric contour rings echo the hero; one ring is lit in the accent colour.
const rings = Array.from({ length: 9 }, (_, i) => i);

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#070d1a", position: "relative", padding: 72 }}>
        <svg width="760" height="760" viewBox="0 0 760 760" style={{ position: "absolute", right: -160, top: -70 }}>
          {rings.map((i) => (
            <ellipse
              key={i}
              cx={380 + i * 6}
              cy={380 - i * 4}
              rx={70 + i * 36}
              ry={52 + i * 30}
              fill="none"
              stroke={i === 4 ? "#f2b25c" : "#2c4370"}
              strokeWidth={i === 4 ? 2.5 : 1.5}
            />
          ))}
        </svg>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", height: "100%" }}>
          <div style={{ color: "#8d99b0", fontSize: 30 }}>{profile.fullName}</div>
          <div style={{ color: "#e7ebf3", fontSize: 92, fontWeight: 700, letterSpacing: -3, lineHeight: 1, marginTop: 18, maxWidth: 720 }}>
            Building intelligent systems.
          </div>
          <div style={{ color: "#8d99b0", fontSize: 28, marginTop: 28 }}>Computer science and data science, DePaul University</div>
        </div>
      </div>
    ),
    size,
  );
}
