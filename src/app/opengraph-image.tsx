import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Kevynn Delgado — Data Science, Research, and Payments Policy";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          backgroundColor: "#0a0a0a",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 48 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 56,
              height: 56,
              borderRadius: 12,
              backgroundColor: "#0a0a0a",
              border: "1px solid rgba(255,255,255,0.15)",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            KD
          </div>
          <div style={{ display: "flex", fontSize: 26, letterSpacing: 3, color: "rgba(255,255,255,0.5)" }}>
            KEVYNNDELGADO.COM
          </div>
        </div>

        <div style={{ display: "flex", fontSize: 72, fontWeight: 700, letterSpacing: -1 }}>
          Kevynn Delgado
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 24,
            fontSize: 30,
            color: "rgba(255,255,255,0.7)",
            maxWidth: 900,
          }}
        >
          Data science, payments policy, and research bridging central banking and AI
        </div>
      </div>
    ),
    { ...size }
  );
}
