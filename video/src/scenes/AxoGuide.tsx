import { Img, Sequence, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Exit } from "../ui/Exit";
import { Lines } from "../ui/Lines";

const SIZE = 300; // taille native du PNG, sans agrandissement

// Axo reste une seule image, déformée en bloc (échelle et inclinaison) : jamais découpée.
export const AxoGuide = ({ lines }: { lines: string[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame, fps, config: { damping: 14, mass: 0.7 } });
  const t = frame / fps;
  const sx = 1 + 0.025 * Math.sin(t * 5);
  const sy = 1 - 0.025 * Math.sin(t * 5);
  const skew = 2.5 * Math.sin(t * 3.2);
  return (
    <Exit id="axo">
      <div
        style={{
          position: "absolute",
          left: (1920 - SIZE) / 2,
          top: 190,
          width: SIZE,
          height: (SIZE * 281) / 300,
          opacity: Math.min(1, enter * 1.5),
          transform: `scale(${enter * sx}, ${enter * sy}) skewX(${skew}deg)`,
          transformOrigin: "50% 100%",
        }}
      >
        <Img src={staticFile("axo-salue.png")} style={{
            width: "100%",
            height: "100%",
            maskImage: "linear-gradient(to bottom, #000 88%, transparent)",
          }} />
      </div>
      <Sequence from={14} layout="none">
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, height: 420 }}>
          <Lines lines={lines} accent={[1]} />
        </div>
      </Sequence>
    </Exit>
  );
};
