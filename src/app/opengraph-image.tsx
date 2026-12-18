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
          background: "linear-gradient(135deg, #09090b 0%, #1c1917 52%, #0a0a0a 100%)",
          color: "#f4f4f5",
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
              borderRadius: 10,
              background: "#f4f4f5",
              color: "#1c1917",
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
              color: "#a8a29e",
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
              color: "#d6d3d1",
            }}
          >
            <div style={{ display: "flex", width: 48, height: 2, background: "#a8a29e" }} />
            <div style={{ display: "flex" }}>software engineer · chennai, india</div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 25,
            color: "#a8a29e",
          }}
        >
          <div style={{ display: "flex" }}>backends, ai and the products around them</div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{ display: "flex", width: 11, height: 11, borderRadius: 999, background: "#34d399" }}
            />
            <div style={{ display: "flex" }}>open to full-time swe roles · 2027</div>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
