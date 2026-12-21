import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { fontFamily } from "../ui/fonts";
import { Lines } from "../ui/Lines";
import { Logo } from "../ui/Logo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const EMAIL = "vous@entreprise.fr";

// Pas d'Exit ici : fondu propre de 15 images vers le blanc, dernière image blanche.
export const Cta = ({ lines }: { lines: string[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const form = spring({ frame: frame - 8, fps, config: { damping: 200 } });
  const chars = Math.round(interpolate(frame, [18, 46], [0, EMAIL.length], clamp));
  const press = interpolate(frame, [50, 54, 60], [1, 0.95, 1], clamp);
  const brand = spring({ frame: frame - 58, fps, config: { damping: 200 } });
  const fade = interpolate(frame, [105, 119], [1, 0], clamp);
  return (
    <AbsoluteFill style={{ opacity: fade, fontFamily }}>
      <div style={{ position: "absolute", left: 0, right: 0, top: 110, height: 220 }}>
        <Lines lines={lines} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 380,
          display: "flex",
          justifyContent: "center",
          gap: 20,
          opacity: form,
          transform: `translateY(${(1 - form) * 30}px)`,
        }}
      >
        <div
          style={{
            width: 640,
            height: 96,
            padding: "0 32px",
            display: "flex",
            alignItems: "center",
            background: C.blanc,
            border: `2px solid ${C.filet}`,
            borderRadius: 14,
            fontSize: 36,
            color: C.ink,
          }}
        >
          {EMAIL.slice(0, chars)}
          <span
            style={{
              width: 3,
              height: 44,
              marginLeft: 2,
              background: C.ink,
              opacity: chars < EMAIL.length || Math.floor(frame / 15) % 2 === 0 ? 1 : 0,
            }}
          />
        </div>
        <div
          style={{
            height: 96,
            padding: "0 48px",
            display: "flex",
            alignItems: "center",
            borderRadius: 14,
            background: C.terra,
            color: C.blanc,
            fontSize: 36,
            fontWeight: 600,
            transform: `scale(${press})`,
          }}
        >
          Rejoindre
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 640,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 32,
          opacity: brand,
          transform: `translateY(${(1 - brand) * 30}px)`,
        }}
      >
        <Logo size={120} />
        <div style={{ fontSize: 64, fontWeight: 600, color: C.ink }}>synaptic-ia.com</div>
      </div>
    </AbsoluteFill>
  );
};
