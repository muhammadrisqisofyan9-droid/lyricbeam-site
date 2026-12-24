import { ImageResponse } from "next/og";

export const alt = "Lyricbeam — synced lyrics overlay for Windows";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#f6f8fc",
          padding: 72,
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: 610,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 48,
                height: 48,
                borderRadius: 14,
                background: "#2f6bff",
                color: "#ffffff",
                fontSize: 26,
                fontWeight: 700,
              }}
            >
              L
            </div>
            <div style={{ fontSize: 28, fontWeight: 700, color: "#0d1117" }}>
              Lyricbeam
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 36,
              fontSize: 58,
              fontWeight: 700,
              letterSpacing: -2,
              lineHeight: 1.06,
              color: "#0d1117",
            }}
          >
            <div>Lirik yang nempel</div>
            <div>ke lagunya.</div>
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 23,
              lineHeight: 1.4,
              color: "#5b6472",
              maxWidth: 520,
            }}
          >
            Overlay lirik sinkron untuk Windows 10 &amp; 11. Deteksi lagu
            otomatis, empat animasi termasuk Motion FX, mode karaoke.
          </div>

          <div
            style={{
              display: "flex",
              marginTop: 32,
              gap: 10,
              fontSize: 17,
              color: "#5b6472",
            }}
          >
            <div
              style={{
                display: "flex",
                padding: "6px 14px",
                borderRadius: 999,
                border: "1px solid #e6eaf1",
                background: "#ffffff",
              }}
            >
              Portable .exe
            </div>
            <div
              style={{
                display: "flex",
                padding: "6px 14px",
                borderRadius: 999,
                border: "1px solid #e6eaf1",
                background: "#ffffff",
              }}
            >
              Gratis
            </div>
            <div
              style={{
                display: "flex",
                padding: "6px 14px",
                borderRadius: 999,
                border: "1px solid #e6eaf1",
                background: "#ffffff",
              }}
            >
              Tanpa akun
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 22,
            width: 420,
            padding: 34,
            borderRadius: 28,
            background: "#0a0c16",
            boxShadow: "0 40px 70px -30px rgba(13,17,23,0.45)",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              fontSize: 13,
              letterSpacing: 2,
              textTransform: "uppercase",
              color: "rgba(255,255,255,0.4)",
            }}
          >
            <div
              style={{
                display: "flex",
                width: 8,
                height: 8,
                borderRadius: 999,
                background: "#34d399",
              }}
            />
            Live sync · Spotify
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              fontSize: 27,
              fontWeight: 700,
              letterSpacing: -0.4,
            }}
          >
            <div style={{ display: "flex", color: "rgba(255,255,255,0.28)" }}>
              Lampu kota mulai redup
            </div>
            <div style={{ display: "flex", color: "#a9c6ff" }}>
              Kita masih di sini
            </div>
            <div style={{ display: "flex", color: "rgba(255,255,255,0.28)" }}>
              Suara kamu jadi lagu
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              paddingTop: 20,
              borderTop: "1px solid rgba(255,255,255,0.08)",
              fontSize: 14,
              color: "rgba(255,255,255,0.5)",
            }}
          >
            Neon Hours · Demo Session
          </div>
        </div>
      </div>
    ),
    size,
  );
}
