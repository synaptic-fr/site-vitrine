import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { C } from "../theme";
import { Card } from "../ui/Card";
import { Exit } from "../ui/Exit";
import { fontFamily } from "../ui/fonts";
import { Lines } from "../ui/Lines";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Contenu d'exemple repris de la carte « Product Owner répond » du site.
const QUESTION = "« Quels risques avions-nous relevés sur la dernière migration de données ? »";
const ANSWER =
  "Trois risques revenaient : la reprise des historiques, les doublons clients et la fenêtre d'arrêt trop courte.";
const SOURCES = ["REX migration CRM.docx — p. 4", "Compte rendu comité 03.md — § 2", "Plan de reprise.md — § 1"];
const META = "3 extraits envoyés · 2 140 tokens · 0,012 €";

const HANDOFF = 100; // le CEO passe la main
const STREAM = [124, 200]; // la réponse s'écrit

const Dot = ({ color }: { color: string }) => (
  <span style={{ width: 16, height: 16, borderRadius: 8, background: color, display: "inline-block" }} />
);

export const Agents = ({ lines }: { lines: string[] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({ frame: frame - 16, fps, config: { damping: 200 } });
  const handed = frame >= HANDOFF + 14;
  const pill = interpolate(frame, [HANDOFF - 6, HANDOFF, HANDOFF + 22, HANDOFF + 28], [0, 1, 1, 0], clamp);
  const chars = Math.round(interpolate(frame, STREAM, [0, ANSWER.length], clamp));
  const ceoWriting = frame >= 52 && frame < HANDOFF;
  const meta = interpolate(frame, [206, 220], [0, 1], clamp);
  return (
    <Exit id="agents">
      <div style={{ position: "absolute", left: 0, right: 0, top: 30, height: 300 }}>
        <Lines lines={lines} accent={[1]} />
      </div>
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 360,
          width: 1640,
          opacity: enter,
          transform: `translateY(${(1 - enter) * 60}px)`,
          fontFamily,
        }}
      >
        <Card>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "26px 40px",
              borderBottom: `1px solid ${C.filet}`,
              fontSize: 28,
              fontWeight: 600,
              color: C.ink,
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Dot color={handed ? C.agents[1] : C.agents[0]} />
              {handed ? "Product Owner répond" : "CEO rédige"}
              <span
                style={{
                  marginLeft: 12,
                  padding: "6px 16px",
                  borderRadius: 20,
                  background: C.bande2,
                  color: C.gris,
                  fontSize: 24,
                  fontWeight: 400,
                  opacity: pill,
                }}
              >
                Passe la main au Product Owner →
              </span>
            </span>
            <span
              style={{
                padding: "6px 16px",
                borderRadius: 8,
                border: `1px solid ${C.filet}`,
                color: C.gris,
                fontSize: 24,
                fontWeight: 400,
              }}
            >
              exemple
            </span>
          </div>
          <div style={{ display: "flex", height: 440 }}>
            <div style={{ flex: 1, padding: "36px 44px", display: "flex", flexDirection: "column", gap: 30 }}>
              <div
                style={{
                  alignSelf: "flex-end",
                  maxWidth: 760,
                  padding: "20px 26px",
                  borderRadius: 18,
                  background: C.bande2,
                  fontSize: 28,
                  lineHeight: 1.35,
                  color: C.ink,
                }}
              >
                {QUESTION}
              </div>
              <div style={{ fontSize: 30, lineHeight: 1.45, color: C.ink, maxWidth: 900 }}>
                {ceoWriting &&
                  [0, 1, 2].map((i) => (
                    <span
                      key={i}
                      style={{
                        display: "inline-block",
                        width: 14,
                        height: 14,
                        marginRight: 10,
                        borderRadius: 7,
                        background: C.agents[0],
                        opacity: 0.3 + 0.6 * Math.max(0, Math.sin((frame - i * 5) / 5)),
                      }}
                    />
                  ))}
                {ANSWER.slice(0, chars)}
              </div>
            </div>
            <div
              style={{
                width: 560,
                padding: "36px 36px",
                background: C.bande,
                borderLeft: `1px solid ${C.filet}`,
                display: "flex",
                flexDirection: "column",
                gap: 18,
              }}
            >
              <div style={{ fontSize: 26, fontWeight: 600, color: C.ink, marginBottom: 6 }}>Contexte utilisé</div>
              {SOURCES.map((s, i) => {
                const p = spring({ frame: frame - 132 - i * 14, fps, config: { damping: 200 } });
                return (
                  <div
                    key={s}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                      padding: "16px 20px",
                      borderRadius: 12,
                      background: C.blanc,
                      border: `1px solid ${C.filet}`,
                      fontSize: 24,
                      color: C.ink,
                      opacity: p,
                      transform: `translateX(${(1 - p) * 30}px)`,
                    }}
                  >
                    <span style={{ width: 4, alignSelf: "stretch", borderRadius: 2, background: C.terra }} />
                    {s}
                  </div>
                );
              })}
              <div style={{ marginTop: "auto", fontSize: 24, color: C.gris, opacity: meta }}>{META}</div>
            </div>
          </div>
        </Card>
      </div>
    </Exit>
  );
};
