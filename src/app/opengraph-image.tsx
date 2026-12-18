import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export const alt = "Soham Rawat — software engineer in Chennai, India";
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
          padding: "72px 84px",
          background:
            "radial-gradient(circle at 50% 0%, #3a281d 0%, #1c1410 46%, #0a0908 100%)",
          color: "#f6f3ef",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 58,
              height: 58,
              borderRadius: 12,
              background: "#f6f3ef",
              color: "#1c1410",
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 0.5,
            }}
          >
            SR
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 24,
              letterSpacing: 3,
              color: "#b5aba1",
              textTransform: "uppercase",
            }}
          >
            portfolio
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 26 }}>
          <div
            style={{
              display: "flex",
              fontSize: 118,
              fontWeight: 700,
              letterSpacing: -4,
              lineHeight: 1,
            }}
          >
            Soham Rawat
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
              fontSize: 32,
              color: "#d9d2c9",
            }}
          >
            <div style={{ display: "flex", width: 48, height: 3, borderRadius: 2, background: "#fb923c" }} />
            <div style={{ display: "flex" }}>Software engineer · Chennai, India</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 25,
            color: "#b5aba1",
          }}
        >
          <div style={{ display: "flex" }}>Backends, AI and the products around them</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{ display: "flex", width: 11, height: 11, borderRadius: 999, background: "#34d399" }}
            />
            <div style={{ display: "flex" }}>Open to full-time SWE roles · 2027</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
