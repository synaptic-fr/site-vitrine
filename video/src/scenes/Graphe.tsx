import { interpolate, Sequence, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { Exit } from "../ui/Exit";
import { fontFamily } from "../ui/fonts";
import { Lines } from "../ui/Lines";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Graine fixe : le même graphe à chaque export.
const mulberry32 = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

type Node = { x: number; y: number; r: number; color: string; delay: number };
type Edge = { a: number; b: number; delay: number };

// Les trois fichiers de l'accroche deviennent les trois nœuds terra.
const HUBS = [
  { x: 520, y: 400, name: "Proposition client.pdf" },
  { x: 960, y: 290, name: "CR comité.docx" },
  { x: 1400, y: 420, name: "Notes mission.md" },
];
const PER_HUB = 12;

const build = () => {
  const rnd = mulberry32(2528);
  const nodes: Node[] = HUBS.map((h, i) => ({ x: h.x, y: h.y, r: 20, color: C.terra, delay: 36 + i * 4 }));
  const edges: Edge[] = [];
  HUBS.forEach((h, hi) => {
    const first = nodes.length;
    for (let k = 0; k < PER_HUB; k++) {
      const ang = (k / PER_HUB) * Math.PI * 2 + rnd() * 0.5;
      const dist = 90 + rnd() * 150;
      nodes.push({
        x: h.x + Math.cos(ang) * dist * 1.25,
        y: h.y + Math.sin(ang) * dist * 0.85,
        r: 6 + rnd() * 7,
        color: rnd() < 0.55 ? C.ink : C.gris,
        delay: 48 + hi * 6 + k * 3,
      });
      edges.push({ a: hi, b: first + k, delay: 58 + hi * 6 + k * 3 });
      if (k > 0 && rnd() < 0.45) edges.push({ a: first + k - 1, b: first + k, delay: 92 + k * 3 });
    }
  });
  edges.push({ a: 0, b: 1, delay: 104 }, { a: 1, b: 2, delay: 112 }, { a: 0, b: 2, delay: 122 });
  // Quelques ponts entre grappes.
  for (let i = 0; i < 4; i++) {
    const a = 3 + Math.floor(rnd() * PER_HUB) + (i % 2) * PER_HUB;
    const b = 3 + Math.floor(rnd() * PER_HUB) + ((i % 2) + 1) * PER_HUB;
    edges.push({ a, b, delay: 124 + i * 6 });
  }
  return { nodes, edges };
};
const { nodes: NODES, edges: EDGES } = build();

export const Graphe = ({ lines }: { lines: string[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // Légère respiration du graphe, déterministe.
  const pos = (n: Node, i: number) => ({
    x: n.x + Math.sin(frame / 40 + i) * 4,
    y: n.y + Math.cos(frame / 47 + i * 1.7) * 4,
  });
  return (
    <Exit id="graphe">
      <svg width={1920} height={720} style={{ position: "absolute", left: 0, top: 0 }}>
        {EDGES.map((e, i) => {
          const p = interpolate(frame, [e.delay, e.delay + 22], [0, 1], clamp);
          const A = pos(NODES[e.a], e.a);
          const B = pos(NODES[e.b], e.b);
          return (
            <line
              key={i}
              x1={A.x}
              y1={A.y}
              x2={A.x + (B.x - A.x) * p}
              y2={A.y + (B.y - A.y) * p}
              stroke={e.a < 3 && e.b < 3 ? C.terra : C.ink}
              strokeOpacity={e.a < 3 && e.b < 3 ? 0.55 : 0.18}
              strokeWidth={e.a < 3 && e.b < 3 ? 3 : 2}
            />
          );
        })}
        {NODES.map((n, i) => {
          const s = spring({ frame: frame - n.delay, fps, config: { damping: 14, mass: 0.6 } });
          const P = pos(n, i);
          return <circle key={i} cx={P.x} cy={P.y} r={n.r * s} fill={n.color} stroke={C.blanc} strokeWidth={3} />;
        })}
      </svg>
      {HUBS.map((h, i) => {
        // Carte de fichier qui se replie sur son nœud.
        const appear = interpolate(frame, [i * 3, i * 3 + 8], [0, 1], clamp);
        const fold = spring({ frame: frame - 24 - i * 4, fps, config: { damping: 200 }, durationInFrames: 18 });
        const scale = 1 - fold * 0.92;
        return (
          <div
            key={h.name}
            style={{
              position: "absolute",
              left: h.x - 190,
              top: h.y - 44,
              width: 380,
              height: 88,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: C.blanc,
              border: `1px solid ${C.filet}`,
              borderRadius: 14 + fold * 30,
              boxShadow: "0 18px 40px rgba(28,25,23,0.10)",
              fontFamily,
              fontWeight: 600,
              fontSize: 28,
              color: C.ink,
              opacity: appear * (1 - fold),
              transform: `scale(${scale})`,
            }}
          >
            {h.name}
          </div>
        );
      })}
      <Sequence from={70} layout="none">
        <div style={{ position: "absolute", left: 0, right: 0, top: 710, height: 340 }}>
          <Lines lines={lines} accent={[1]} />
        </div>
      </Sequence>
    </Exit>
  );
};
