import { ImageResponse } from "next/og";
import { getProjectById, publishedProjects } from "@/data/projects";
import { site } from "@/data/config";

// A share card per case study, so links to /projects/<id> preview the
// project itself rather than the generic home-page card.
export const alt = "Case study by Harsh Sangani";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return publishedProjects.map((p) => ({ id: p.id }));
}

const ACCENTS = {
  sky: { hex: "#38bdf8", rgb: "56,189,248" },
  violet: { hex: "#a78bfa", rgb: "167,139,250" },
};

export default function ProjectOgImage({ params }) {
  const project = getProjectById(params.id);
  const accent = ACCENTS[project?.accent] || ACCENTS.sky;
  const title = project?.title || site.name;
  const tagline = project?.tagline || site.title;
  const tech = (project?.technologies || []).slice(0, 4);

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
          backgroundImage: `radial-gradient(circle at 85% 10%, rgba(${accent.rgb},0.22) 0%, transparent 55%)`,
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              display: "flex",
              color: accent.hex,
              fontSize: 22,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
            }}
          >
            Case Study
          </div>
          <div style={{ display: "flex", width: 40, height: 1, background: "rgba(255,255,255,0.25)" }} />
          <div style={{ display: "flex", color: "#94a3b8", fontSize: 22 }}>
            {project?.category || ""}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ color: "#ffffff", fontSize: 92, fontWeight: 700, letterSpacing: "-0.03em" }}>
            {title}
          </div>
          <div style={{ color: accent.hex, fontSize: 40, lineHeight: 1.25, marginTop: 12, maxWidth: 1000 }}>
            {tagline}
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
          {tech.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                color: "#94a3b8",
                fontSize: 22,
                border: "1px solid rgba(255,255,255,0.12)",
                borderRadius: 999,
                padding: "8px 20px",
              }}
            >
              {t}
            </div>
          ))}
          <div style={{ display: "flex", flex: 1 }} />
          <div style={{ display: "flex", color: "#cbd5e1", fontSize: 24, fontWeight: 600 }}>
            {site.name}
          </div>
        </div>
      </div>
    ),
    size
  );
}
