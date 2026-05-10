import { ImageResponse } from "next/og";

export const alt = "Hydrogen Technologies — We engineer systems that think.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#fafaf9",
          color: "#0a0a0b",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        {/* Top: brand mark + wordmark */}
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="12" cy="12" r="11" stroke="#0a0a0b" strokeWidth="1" />
            <path
              d="M7 7v10M17 7v10M7 12h10"
              stroke="#0a0a0b"
              strokeWidth="1"
              strokeLinecap="square"
            />
          </svg>
          <div
            style={{
              display: "flex",
              fontSize: 18,
              letterSpacing: "0.22em",
              textTransform: "uppercase",
              fontFamily: "monospace",
            }}
          >
            <span>HYDROGEN</span>
            <span style={{ color: "#6b6b6e" }}>&nbsp;/ TECHNOLOGIES</span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 1000 }}>
          <div
            style={{
              fontSize: 22,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#6b6b6e",
              fontFamily: "monospace",
              marginBottom: 24,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <span style={{ display: "block", height: 1, width: 48, background: "#d0d0cc" }} />
            <span>An engineering practice</span>
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 96,
              lineHeight: 1.02,
              letterSpacing: "-0.02em",
              fontFamily: "Georgia, serif",
            }}
          >
            We engineer systems that{" "}
            <span style={{ fontStyle: "italic", color: "#3a3a3d", marginLeft: 16 }}>think.</span>
          </div>
        </div>

        {/* Bottom meta */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#6b6b6e",
            fontFamily: "monospace",
          }}
        >
          <span>hydrogen.technology</span>
          <span>Est. MMXXVI</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
