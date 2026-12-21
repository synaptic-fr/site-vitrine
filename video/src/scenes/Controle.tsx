import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { Exit } from "../ui/Exit";
import { fontFamily } from "../ui/fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const STAGGER = 24;
const CHECK = 60; // longueur du tracé de la coche

export const Controle = ({ lines }: { lines: string[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Exit id="controle">
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 56, fontFamily }}>
          {lines.map((line, i) => {
            const t = frame - 8 - i * STAGGER;
            const draw = interpolate(t, [0, 14], [CHECK, 0], clamp);
            const p = spring({ frame: t - 6, fps, config: { damping: 200 } });
            return (
              <div key={line} style={{ display: "flex", alignItems: "center", gap: 40 }}>
                <svg width={72} height={72} viewBox="0 0 72 72">
                  <path
                    d="M14 38 L30 54 L58 20"
                    fill="none"
                    stroke={C.terra}
                    strokeWidth={9}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeDasharray={CHECK}
                    strokeDashoffset={draw}
                  />
                </svg>
                <div
                  style={{
                    fontSize: 72,
                    fontWeight: 600,
                    color: C.ink,
                    opacity: p,
                    transform: `translateX(${(1 - p) * 30}px)`,
                  }}
                >
                  {line}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Exit>
  );
};
