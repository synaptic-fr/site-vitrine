import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { fontFamily } from "./fonts";

const STAGGER = 24; // images entre deux lignes

export const Lines = ({
  lines,
  accent = [],
  strike = false,
  color = C.ink,
}: {
  lines: string[];
  accent?: number[];
  strike?: boolean;
  color?: string;
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 28,
        fontFamily,
        fontWeight: 600,
        fontSize: 88,
        lineHeight: 1.1,
        textAlign: "center",
        padding: "0 160px",
      }}
    >
      {lines.map((line, i) => {
        const p = spring({ frame: frame - i * STAGGER, fps, config: { damping: 200 } });
        const s = strike
          ? interpolate(frame - i * STAGGER, [18, 36], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
          : 0;
        return (
          <div
            key={i}
            style={{
              position: "relative",
              color: accent.includes(i) ? C.terra : color,
              opacity: p,
              transform: `translateY(${(1 - p) * 40}px)`,
            }}
          >
            {line}
            {strike && (
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  top: "55%",
                  height: 6,
                  width: `${s * 100}%`,
                  background: C.terra,
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
