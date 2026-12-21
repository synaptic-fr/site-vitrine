import type React from "react";
import { AbsoluteFill, Audio, Sequence, interpolate, staticFile } from "remotion";
import { SCENES, type SceneId } from "./timeline";
import { C } from "./theme";
import { Lines } from "./ui/Lines";
import { Accroche } from "./scenes/Accroche";
import { Agents } from "./scenes/Agents";
import { AxoGuide } from "./scenes/AxoGuide";
import { Bascule } from "./scenes/Bascule";
import { Controle } from "./scenes/Controle";
import { Cta } from "./scenes/Cta";
import { Graphe } from "./scenes/Graphe";
import { PasVotreFaute } from "./scenes/PasVotreFaute";
import { Probleme } from "./scenes/Probleme";
import { Risque } from "./scenes/Risque";

// Une scène sans composant retombe sur Lines.
const SCENE_COMPONENTS: Partial<Record<SceneId, React.FC<{ lines: string[] }>>> = {
  accroche: Accroche,
  probleme: Probleme,
  pasVotreFaute: PasVotreFaute,
  risque: Risque,
  bascule: Bascule,
  graphe: Graphe,
  agents: Agents,
  controle: Controle,
  axo: AxoGuide,
  cta: Cta,
};

const DURATION = 56 * 30;
const FADE = 30;
const volume = (f: number) =>
  interpolate(f, [0, FADE, DURATION - FADE, DURATION], [0, 0.6, 0.6, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const Presentation = () => (
  <AbsoluteFill style={{ background: C.blanc }}>
    {SCENES.map((sc) => {
      const Scene = SCENE_COMPONENTS[sc.id];
      return (
        <Sequence key={sc.id} from={sc.from} durationInFrames={sc.duration}>
          {Scene ? <Scene lines={sc.lines} /> : <Lines lines={sc.lines} />}
        </Sequence>
      );
    })}
    <Audio src={staticFile("musique.mp3")} endAt={DURATION} volume={volume} />
  </AbsoluteFill>
);
