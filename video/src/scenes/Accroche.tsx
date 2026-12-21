import { Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { Card } from "../ui/Card";
import { Exit } from "../ui/Exit";
import { fontFamily } from "../ui/fonts";
import { Lines } from "../ui/Lines";

const FILES = [
  { name: "Proposition client.pdf", ext: "PDF", tint: C.terra, x: 170, y: 150, tilt: -6, delay: 0 },
  { name: "CR comité.docx", ext: "DOCX", tint: C.agents[1], x: 700, y: 90, tilt: 3, delay: 8 },
  { name: "Notes mission.md", ext: "MD", tint: C.agents[2], x: 1230, y: 170, tilt: -2, delay: 16 },
];

const Doc = ({ name, ext, tint }: { name: string; ext: string; tint: string }) => (
  <div style={{ width: 520, padding: "34px 36px 38px", fontFamily }}>
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div
        style={{
          minWidth: 76,
          padding: "8px 12px",
          borderRadius: 8,
          background: tint,
          color: C.blanc,
          fontWeight: 600,
          fontSize: 20,
          letterSpacing: 1,
          textAlign: "center",
        }}
      >
        {ext}
      </div>
      <div style={{ fontWeight: 600, fontSize: 32, color: C.ink, whiteSpace: "nowrap" }}>{name}</div>
    </div>
    {[100, 86, 64].map((w, i) => (
      <div key={i} style={{ marginTop: i ? 14 : 30, height: 14, width: `${w}%`, borderRadius: 7, background: C.bande2 }} />
    ))}
  </div>
);

export const Accroche = ({ lines }: { lines: string[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Exit id="accroche">
      {FILES.map((f) => {
        const p = spring({ frame: frame - f.delay, fps, config: { damping: 22, mass: 0.9 } });
        return (
          <div
            key={f.name}
            style={{
              position: "absolute",
              left: f.x,
              top: f.y,
              opacity: Math.min(1, p * 2),
              transform: `translateY(${(1 - p) * -520}px) rotate(${(1 - p) * f.tilt * 2}deg)`,
            }}
          >
            <Card tilt={f.tilt}>
              <Doc {...f} />
            </Card>
          </div>
        );
      })}
      <Sequence from={45} layout="none">
        <div style={{ position: "absolute", left: 0, right: 0, top: 520, height: 420 }}>
          <Lines lines={lines} />
        </div>
      </Sequence>
    </Exit>
  );
};
