import { ImageResponse } from "next/og";

// Generated at build time — no binary asset to keep in sync with the copy.
export const alt = "Harsh Sangani — Software Engineer specializing in React, Next.js and TypeScript";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#080b12",
          backgroundImage:
            "radial-gradient(circle at 20% 0%, rgba(56,189,248,0.18) 0%, transparent 55%)",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 52,
              height: 52,
              borderRadius: 14,
              border: "1px solid rgba(56,189,248,0.35)",
              background: "rgba(56,189,248,0.12)",
              color: "#38bdf8",
              fontSize: 22,
              fontWeight: 600,
            }}
          >
            HS
          </div>
          <div style={{ color: "#ffffff", fontSize: 26, fontWeight: 600 }}>Harsh Sangani</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              color: "#ffffff",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              maxWidth: 950,
            }}
          >
            I build modern web applications
          </div>
          <div
            style={{
              color: "#38bdf8",
              fontSize: 66,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              maxWidth: 950,
            }}
          >
            that turn ideas into products.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 28,
          }}
        >
          {["React", "Next.js", "TypeScript", "Node.js"].map((tech) => (
            <div
              key={tech}
              style={{
                display: "flex",
                color: "#94a3b8",
                fontSize: 22,
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 999,
                padding: "8px 20px",
              }}
            >
              {tech}
            </div>
          ))}
          <div style={{ display: "flex", flex: 1 }} />
          <div style={{ color: "#64748b", fontSize: 22 }}>Software Engineer</div>
        </div>
      </div>
    ),
    size
  );
}
