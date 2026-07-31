import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { profile } from "@/data/profile";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Reuses the real lanyard ID-card photo (public/lanyard/profile-front.jpg —
// the same photo shown in the 3D lanyard on the homepage) instead of a
// generic text-only card, per request to make the "top of the site" photo
// what shows up in link previews. Generated at request time (not a static
// file) so the copy stays in sync with data/profile.ts automatically.
export default async function Image() {
  const photoBuffer = await readFile(path.join(process.cwd(), "public/lanyard/profile-front.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          background: "#fcf9f8",
          padding: "72px",
          position: "relative",
        }}
      >
        {/* Folder tab, same "Volume I // Year" motif as the real Hero */}
        <div
          style={{
            display: "flex",
            position: "absolute",
            top: 0,
            left: 88,
            background: "#e8dcc8",
            color: "#4a3d28",
            fontSize: 22,
            letterSpacing: 6,
            textTransform: "uppercase",
            padding: "14px 32px 10px",
            borderRadius: "0 0 6px 6px",
          }}
        >
          Volume I // 2026
        </div>

        <div
          style={{
            display: "flex",
            width: "100%",
            height: "100%",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 24,
          }}
        >
          {/* Left: name + role */}
          <div style={{ display: "flex", flexDirection: "column", maxWidth: 620 }}>
            <div style={{ display: "flex", fontSize: 34, color: "#590d2a", marginBottom: 8 }}>
              Portfolio
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                fontSize: 92,
                fontWeight: 700,
                lineHeight: 0.98,
                color: "#23181b",
                textTransform: "uppercase",
              }}
            >
              <span>Emily</span>
              <span style={{ color: "#590d2a" }}>Chan-Sato</span>
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 32,
                fontSize: 24,
                color: "#6b5d5f",
                letterSpacing: 1,
              }}
            >
              {profile.taglines.slice(0, 3).join("  —  ")}
            </div>
          </div>

          {/* Right: the real lanyard photo, same crop as the ID card */}
          <div
            style={{
              display: "flex",
              width: 320,
              height: 440,
              borderRadius: 10,
              overflow: "hidden",
              border: "6px solid #ffffff",
              boxShadow: "0 20px 50px rgba(0,0,0,0.25)",
              position: "relative",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- satori requires plain <img>, not next/image */}
            <img
              src={photoSrc}
              alt=""
              width={320}
              height={440}
              style={{ objectFit: "cover", objectPosition: "center 20%" }}
            />
            <div
              style={{
                display: "flex",
                position: "absolute",
                top: -8,
                left: "50%",
                width: 8,
                height: 56,
                background: "#590d2a",
              }}
            />
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
