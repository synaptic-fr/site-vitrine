import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { Exit } from "../ui/Exit";
import { Lines } from "../ui/Lines";
import { Logo } from "../ui/Logo";

const LOGO = 200;
const RING = 16; // liseré blanc : le carré terra du logo reste lisible sur fond terra

export const Bascule = ({ lines }: { lines: string[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - 34, fps, config: { damping: 200 } });
  return (
    <Exit id="bascule">
      <AbsoluteFill style={{ background: C.terra }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 120, height: 460 }}>
        <Lines lines={lines} color={C.blanc} />
      </div>
      <div
        style={{
          position: "absolute",
          left: (1920 - LOGO) / 2 - RING,
          top: 640,
          padding: RING,
          borderRadius: (LOGO + 2 * RING) * 0.22,
          background: C.blanc,
          boxShadow: "0 24px 50px rgba(28,25,23,0.18)",
          lineHeight: 0,
          opacity: p,
          transform: `scale(${0.86 + 0.14 * p})`,
        }}
      >
        <Logo size={LOGO} />
      </div>
    </Exit>
  );
};
