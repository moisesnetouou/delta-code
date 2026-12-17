import { ImageResponse } from "next/og";
import { dictionaries } from "@/i18n/dictionary";
import { buildTowers, type TowerCell } from "@/lib/towers";

const { hero, meta } = dictionaries.pt;

export const alt = meta.ogAlt;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STACK = "TypeScript · React · Next.js · React Native · Node.js";
const TOWERS = buildTowers(16, 19, 29).reverse();

async function loadInter(weight: number, text: string) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=Inter:wght@${weight}&text=${encodeURIComponent(text)}`,
    ).then((res) => res.text());
    const url = css.match(
      /src: url\((.+?)\) format\('(?:opentype|truetype)'\)/,
    )?.[1];
    if (!url) return null;
    return await fetch(url).then((res) => res.arrayBuffer());
  } catch {
    return null;
  }
}

function Towers({ columns }: { columns: TowerCell[][] }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 4 }}>
      {columns.map((cells, i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: static seeded columns
          key={i}
          style={{ display: "flex", flexDirection: "column-reverse", gap: 4 }}
        >
          {cells.map((cell, j) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: static seeded cells
              key={j}
              style={{
                width: 11,
                height: 11,
                borderRadius: 2,
                background: cell.color,
              }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default async function OpengraphImage() {
  const text = `Moisés Neto.delta-code-dev.vercel.app${hero.role}${STACK}${hero.also.join("")}Δ·`;
  const [regular, semibold] = await Promise.all([
    loadInter(400, text),
    loadInter(600, text),
  ]);
  const fonts = [
    regular && { name: "Inter", data: regular, weight: 400 as const },
    semibold && { name: "Inter", data: semibold, weight: 600 as const },
  ].filter((font) => font !== null && font !== undefined);

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: "#0A0A0C",
        color: "#F2F2F3",
        fontFamily: fonts.length ? "Inter" : "sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage:
            "linear-gradient(#222327 1px, transparent 1px), linear-gradient(90deg, #222327 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          opacity: 0.45,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          backgroundImage:
            "linear-gradient(180deg, rgba(0, 217, 255, 0.12) 0%, rgba(10, 10, 12, 0.6) 45%, #0A0A0C 80%)",
        }}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          width: "100%",
          padding: "64px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <svg
            width="34"
            height="34"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#F2F2F3"
            strokeWidth="2.2"
            strokeLinejoin="round"
            role="img"
            aria-label="Δ"
          >
            <path d="M12 3.5 21 20H3Z" />
          </svg>
          <span style={{ fontSize: 24, color: "#8D9099" }}>
            delta-code-dev.vercel.app
          </span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            marginTop: 64,
            fontSize: 92,
            fontWeight: 600,
            lineHeight: 1.02,
            letterSpacing: "-0.045em",
          }}
        >
          <span>Moisés Neto.</span>
          <span style={{ color: "#8D9099" }}>{hero.role}</span>
        </div>

        <div
          style={{
            display: "flex",
            marginTop: 30,
            fontSize: 30,
            color: "#B4B6BD",
          }}
        >
          {STACK}
        </div>

        <div style={{ display: "flex", gap: 12, marginTop: 30 }}>
          {hero.also.map((item) => (
            <div
              key={item}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                height: 44,
                padding: "0 18px",
                border: "1px solid #2D2F34",
                borderRadius: 999,
                fontSize: 20,
                color: "#B4B6BD",
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  background: "#00D9FF",
                }}
              />
              {item}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          right: 40,
          bottom: 0,
          display: "flex",
          opacity: 0.9,
        }}
      >
        <Towers columns={TOWERS} />
      </div>
    </div>,
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
