import { ImageResponse } from "next/og";

// Home-screen / bookmark icon for iOS and Android, generated at build time.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#080b12",
          backgroundImage: "radial-gradient(circle at 30% 20%, rgba(56,189,248,0.35) 0%, transparent 65%)",
          color: "#38bdf8",
          fontSize: 78,
          fontWeight: 700,
          letterSpacing: "-0.04em",
        }}
      >
        HS
      </div>
    ),
    size
  );
}
