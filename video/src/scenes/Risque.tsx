import { interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { Card } from "../ui/Card";
import { Exit } from "../ui/Exit";
import { fontFamily } from "../ui/fonts";
import { Lines } from "../ui/Lines";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Bulle de chat générique : aucun nom ni logo de fournisseur.
const Bubble = ({ frame }: { frame: number }) => (
  <div style={{ position: "relative", width: 440, height: 200 }}>
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius: 36,
        background: C.bande,
        border: `1px solid ${C.filet}`,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 22,
      }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            width: 22,
            height: 22,
            borderRadius: 11,
            background: C.gris,
            opacity: 0.35 + 0.5 * Math.max(0, Math.sin((frame - i * 5) / 5)),
          }}
        />
      ))}
    </div>
    <svg width="60" height="40" viewBox="0 0 60 40" style={{ position: "absolute", left: 56, bottom: -38 }}>
      <path d="M0 0 L0 38 L44 0" fill={C.bande} stroke={C.filet} strokeWidth="1" />
      <path d="M1 -1 L43 -1" stroke={C.bande} strokeWidth="3" />
    </svg>
  </div>
);

export const Risque = ({ lines }: { lines: string[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 200 } });
  const slide = spring({ frame: frame - 12, fps, config: { damping: 200 }, durationInFrames: 26 });
  const swallow = interpolate(frame, [30, 40], [1, 0], clamp);
  const pulse = 1 + 0.04 * interpolate(frame, [34, 40, 50], [0, 1, 0], clamp);
  return (
    <Exit id="risque">
      <div style={{ position: "absolute", left: 740, top: 210, opacity: enter, transform: `scale(${pulse})` }}>
        <Bubble frame={frame} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 240,
          top: 254,
          opacity: enter * swallow,
          transform: `translateX(${slide * 520}px) scale(${1 - slide * 0.45})`,
          transformOrigin: "center",
        }}
      >
        <Card tilt={-3}>
          <div style={{ display: "flex", alignItems: "center", gap: 22, padding: "34px 44px", fontFamily }}>
            <svg width="52" height="44" viewBox="0 0 52 44">
              <path d="M2 8a4 4 0 0 1 4-4h14l6 6h20a4 4 0 0 1 4 4v24a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4z" fill={C.terra} />
            </svg>
            <div style={{ fontSize: 34, fontWeight: 600, color: C.ink }}>Confidentiel</div>
          </div>
        </Card>
      </div>
      <Sequence from={30} layout="none">
        <div style={{ position: "absolute", left: 0, right: 0, top: 480, height: 480 }}>
          <Lines lines={lines} />
        </div>
      </Sequence>
    </Exit>
  );
};
