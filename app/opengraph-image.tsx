import { ImageResponse } from "next/og";
import { bandPaths, bandViewBox } from "../components/brand/paths";

export const alt = "Farol em Movimento · Cuidar do corpo também é cuidar da alma";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const fills = {
  lavender: "#B691C6",
  mustard: "#E7C46B",
  sage: "#8FA27D",
  coral: "#E2856C",
} as const;

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "#F4EFE7",
          padding: "0 80px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 700, color: "#566A49", letterSpacing: 6 }}>
            FAROL EM MOVIMENTO
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 76,
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: -2,
              fontFamily: "serif",
              color: "#4E1A47",
            }}
          >
            Cuidar do corpo também é cuidar da alma.
          </div>
          <div style={{ display: "flex", marginTop: 32, fontSize: 28, color: "#4E1A47" }}>
            Saúde para mulheres 40+
          </div>
        </div>
        <svg width="480" height="307" viewBox={bandViewBox} xmlns="http://www.w3.org/2000/svg">
          {(Object.keys(fills) as (keyof typeof fills)[]).map((k) => (
            <path key={k} d={bandPaths[k]} fill={fills[k]} fillRule="evenodd" />
          ))}
        </svg>
      </div>
    ),
    size,
  );
}
