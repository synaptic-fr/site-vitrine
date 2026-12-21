import { interpolate, Sequence, useCurrentFrame } from "remotion";
import { C } from "../theme";
import { Exit } from "../ui/Exit";
import { fontFamily } from "../ui/fonts";
import { Lines } from "../ui/Lines";

const QUERY = "qui a déjà chiffré une migration ?";
const TYPE_START = 12;
const PER_CHAR = 1.6; // images par lettre
const TYPED_END = TYPE_START + QUERY.length * PER_CHAR;
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Probleme = ({ lines }: { lines: string[] }) => {
  const frame = useCurrentFrame();
  const shown = QUERY.slice(0, Math.max(0, Math.floor((frame - TYPE_START) / PER_CHAR)));
  const caretOn = frame < TYPED_END + 6 || Math.floor(frame / 15) % 2 === 0;
  const barIn = interpolate(frame, [0, 12], [0, 1], clamp);
  const empty = interpolate(frame, [TYPED_END + 10, TYPED_END + 20], [0, 1], clamp);
  return (
    <Exit id="probleme">
      <div style={{ position: "absolute", left: 410, top: 250, width: 1100, fontFamily }}>
        <div
          style={{
            height: 120,
            borderRadius: 60,
            background: C.blanc,
            border: `1px solid ${C.filet}`,
            boxShadow: "0 18px 40px rgba(28,25,23,0.08), 0 2px 6px rgba(28,25,23,0.05)",
            display: "flex",
            alignItems: "center",
            padding: "0 48px",
            gap: 28,
            opacity: barIn,
            transform: `translateY(${(1 - barIn) * 20}px)`,
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={C.gris} strokeWidth="2.2" strokeLinecap="round">
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5L21 21" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 400, color: C.ink, whiteSpace: "pre" }}>
            {shown}
            <span style={{ display: "inline-block", width: 3, height: 50, marginLeft: 4, verticalAlign: "middle", background: C.terra, opacity: caretOn ? 1 : 0 }} />
          </div>
        </div>
        <div style={{ marginTop: 30, paddingLeft: 48, fontSize: 32, fontWeight: 400, color: C.gris, opacity: empty }}>
          0 résultat
        </div>
      </div>
      <Sequence from={Math.ceil(TYPED_END) + 22} layout="none">
        <div style={{ position: "absolute", left: 0, right: 0, top: 560, height: 420 }}>
          <Lines lines={lines} />
        </div>
      </Sequence>
    </Exit>
  );
};
